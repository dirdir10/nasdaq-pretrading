# Uploads local changes now, waits until the cloud tests pass (so the fixed version
# becomes "stable"), then starts the 2-year history build + 5-day back-test.
$ErrorActionPreference = "Continue"
$Root = Split-Path $PSScriptRoot -Parent
Set-Location $Root
function Info($t) { Write-Host "    $t" }
function Fail($t) { Write-Host "    FAILED: $t" -ForegroundColor Red; exit 1 }

Write-Host "[1] Uploading the folder to GitHub" -ForegroundColor Cyan
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "sync.ps1")
git fetch -q origin main 2>$null
$sha = (git rev-parse HEAD).Trim()
$remote = (git rev-parse origin/main 2>$null).Trim()
if ($sha -ne $remote) { Fail "local version is not on GitHub yet - see tools\sync.log" }
$slug = (gh repo view --json nameWithOwner -q .nameWithOwner 2>$null)
if (-not $slug) { Fail "cannot find the GitHub repository (run install.bat first)" }
$slug = $slug.Trim()
Info "OK  version $($sha.Substring(0,7)) is on $slug"

Write-Host "[2] Waiting for the cloud tests of this version (usually 2-4 minutes)" -ForegroundColor Cyan
$deadline = (Get-Date).AddMinutes(20)
$started = $false
while ((Get-Date) -lt $deadline) {
    $json = gh run list -R $slug --workflow ci.yml --commit $sha --limit 1 --json databaseId,status,conclusion 2>$null
    $run = $null
    if ($json) { $run = ($json | ConvertFrom-Json) | Select-Object -First 1 }
    if (-not $run) {
        if (-not $started -and (Get-Date) -gt $deadline.AddMinutes(-18)) {
            gh workflow run ci.yml -R $slug 2>$null | Out-Null; $started = $true; Info "tests started manually"
        }
    } elseif ($run.status -eq "completed") {
        if ($run.conclusion -eq "success") { Info "OK  tests passed - this version is now 'stable'"; break }
        Fail "the tests failed: https://github.com/$slug/actions/runs/$($run.databaseId)"
    } else { Info "tests: $($run.status) ..." }
    Start-Sleep -Seconds 20
}
if ((Get-Date) -ge $deadline) { Fail "timed out waiting for the tests" }

Write-Host "[3] Starting the history build + 5-day back-test" -ForegroundColor Cyan
gh workflow run backtest.yml -R $slug -f mode=bootstrap -f days=5 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) { Fail "could not start backtest.yml" }
$owner, $repo = $slug.Split("/")
$url = "https://$owner.github.io/$repo/"
Info "OK  started (30-60 minutes). Progress: $url  (tab: backtest) + Telegram"
Start-Process $url
exit 0
