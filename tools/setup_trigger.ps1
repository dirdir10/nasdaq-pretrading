# ===================================================================
#  Precise start times for the agent (needed: GitHub's own scheduler
#  started the morning runs 13-16 hours late on 30.11.2026).
#
#  1. cron-job.org (free, in the cloud, New York time zone, works when
#     the PC is off) starts the GitHub workflows at exact times:
#       morning  Mon-Fri 07:05 / 07:35 / 08:05 / 08:35 New York
#       journal  Mon-Fri 17:40 New York (it then refreshes the 5-day back-test)
#  2. Backup on this PC (only when it is on): Mon-Fri 14:05 and 15:05 Israel time.
#  Extra starts are harmless: the agent runs once per day and the rest exit.
#  Safe to run again (old trigger jobs are replaced).
# ===================================================================
$ErrorActionPreference = "Continue"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Root = Split-Path $PSScriptRoot -Parent
Set-Location $Root
function Step($n, $t) { Write-Host ""; Write-Host "[$n] $t" -ForegroundColor Cyan }
function Ok($t) { Write-Host "    OK  $t" -ForegroundColor Green }
function Info($t) { Write-Host "    $t" }
function Warn($t) { Write-Host "    $t" -ForegroundColor Yellow }
function Fail($t) { Write-Host "    FAILED: $t" -ForegroundColor Red; exit 1 }
function ReadSecret($prompt) {
    $s = Read-Host $prompt -AsSecureString
    $v = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))
    return $v.Trim().Trim([char]0xFEFF)
}

# repository from config.yaml
$cfg = Get-Content (Join-Path $Root "config.yaml") -Raw -Encoding UTF8
$owner = [regex]::Match($cfg, '(?m)^\s*owner:\s*"([^"]+)"').Groups[1].Value
$repo = [regex]::Match($cfg, '(?m)^\s*repo:\s*"([^"]+)"').Groups[1].Value
if (-not $owner -or $owner -eq "YOUR_GITHUB_USER") { Fail "config.yaml has no GitHub owner - run install.bat first" }
$slug = "$owner/$repo"
$api = "https://api.github.com/repos/$slug/actions/workflows"
Info "Repository: $slug"

Step 1 "GitHub token that may only start this repository's workflows"
Info "A browser page opens. Fill in:"
Info "  Token name:            nasdaq-agent-trigger"
Info "  Expiration:            No expiration (or the longest offered)"
Info "  Repository access:     Only select repositories -> $repo"
Info "  Permissions:           Repository permissions -> Actions -> Read and write"
Info "Click 'Generate token' and copy it (starts with github_pat_)."
Start-Process "https://github.com/settings/personal-access-tokens/new"
$pat = ReadSecret "    Paste the token"
if (-not $pat) { Fail "no token" }
$gh = @{ Authorization = "Bearer $pat"; Accept = "application/vnd.github+json"; "X-GitHub-Api-Version" = "2022-11-28"; "User-Agent" = "nasdaq-agent-setup" }
try {
    # starting the test workflow (ci.yml) proves the token can start workflows; it only runs the tests
    Invoke-RestMethod -Method Post -Uri "$api/ci.yml/dispatches" -Headers $gh -ContentType "application/json" -Body '{"ref":"main"}' | Out-Null
    Ok "token works (it started the test workflow as a check)"
} catch { Fail "the token cannot start workflows in $slug ($($_.Exception.Message)). Check 'Actions: Read and write' and the repository selection." }

Step 2 "cron-job.org (free) - precise start times in the cloud"
Info "A browser page opens. Create a free account (confirm the e-mail), then:"
Info "  Settings -> API -> Create API key   (leave 'Allowed IP addresses' empty)"
Start-Process "https://console.cron-job.org/signup"
$key = ReadSecret "    Paste the cron-job.org API key"
if (-not $key) { Fail "no API key" }
$cj = @{ Authorization = "Bearer $key" }
try { $jobs = (Invoke-RestMethod -Uri "https://api.cron-job.org/jobs" -Headers $cj).jobs }
catch { Fail "cron-job.org did not accept the API key ($($_.Exception.Message))" }
foreach ($j in $jobs) {
    if ($j.title -like "nasdaq-agent*") {
        Invoke-RestMethod -Method Delete -Uri "https://api.cron-job.org/jobs/$($j.jobId)" -Headers $cj | Out-Null
        Info "removed old job: $($j.title)"
    }
}
function NewJob($title, $workflow, $hours, $minutes) {
    $job = @{ job = @{
        title = $title; url = "$api/$workflow/dispatches"; enabled = $true; saveResponses = $true; requestMethod = 1
        notification = @{ onFailure = $true; onSuccess = $false; onDisable = $true }
        extendedData = @{
            headers = @{ Authorization = "Bearer $pat"; Accept = "application/vnd.github+json"; "X-GitHub-Api-Version" = "2022-11-28"; "Content-Type" = "application/json"; "User-Agent" = "cron-job.org" }
            body = '{"ref":"main"}'
        }
        schedule = @{ timezone = "America/New_York"; expiresAt = 0; hours = $hours; minutes = $minutes; mdays = @(-1); months = @(-1); wdays = @(1, 2, 3, 4, 5) }
    } }
    $json = $job | ConvertTo-Json -Depth 8
    for ($i = 1; $i -le 3; $i++) {
        try {
            $r = Invoke-RestMethod -Method Put -Uri "https://api.cron-job.org/jobs" -Headers $cj -ContentType "application/json" -Body $json
            Ok "$title  (job $($r.jobId))"; return $true
        } catch { Start-Sleep -Seconds 15 }   # create limit: 5 per minute
    }
    Warn "could not create $title"; return $false
}
$a = NewJob "nasdaq-agent morning (07:05-08:35 NY)" "morning.yml" @(7, 8) @(5, 35)
Start-Sleep -Seconds 13
$b = NewJob "nasdaq-agent journal + backtest (17:40 NY)" "journal.yml" @(17) @(40)
if (-not ($a -and $b)) { Fail "cron-job.org jobs were not created - run setup_trigger.bat again" }

Step 3 "Backup trigger on this PC (when it is on): Mon-Fri 14:05 and 15:05 Israel time"
$vbs = Join-Path $PSScriptRoot "dispatch_hidden.vbs"
$tr = "wscript.exe \`"$vbs\`" morning.yml"
foreach ($t in @("14:05", "15:05")) {
    $name = "NasdaqAgentMorning_" + $t.Replace(":", "")
    schtasks /Create /TN $name /TR $tr /SC WEEKLY /D MON,TUE,WED,THU,FRI /ST $t /F 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) { Ok "task $name" } else { Warn "could not create task $name (the cloud trigger is enough)" }
}

Write-Host ""
Write-Host "Done. From the next trading day the morning run starts at 07:05 New York (14:05 Israel)." -ForegroundColor Green
Write-Host "cron-job.org e-mails you if a start fails. The token is not stored on this PC."
exit 0
