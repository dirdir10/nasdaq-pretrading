# Keeps the local folder and GitHub identical (runs every 5 minutes, hidden).
#  - local edits are committed and pushed  -> GitHub runs the tests -> if they pass, the
#    scheduled runs use the new version (tag "stable"). No manual install step.
#  - changes made in the cloud (guide.html, config.js) are pulled into the folder.
$ErrorActionPreference = "Continue"
$Root = Split-Path $PSScriptRoot -Parent
Set-Location $Root
$Log = Join-Path $PSScriptRoot "sync.log"
function L($m) { "$(Get-Date -Format s)  $m" | Out-File -Append -Encoding utf8 $Log }
if ((Test-Path $Log) -and ((Get-Item $Log).Length -gt 1MB)) { Remove-Item $Log }

if (-not (Test-Path .git)) { L "not a git folder - run tools\install.ps1 first"; exit 1 }
if (Test-Path .git\rebase-merge) { git rebase --abort 2>$null }

# editable workflow copies in .\workflows -> .github\workflows (GitHub reads only that folder)
if (Test-Path workflows) {
    New-Item -ItemType Directory -Force ".github\workflows" | Out-Null
    Get-ChildItem workflows -Filter *.yml | ForEach-Object {
        $dst = Join-Path ".github\workflows" $_.Name
        if (-not (Test-Path $dst) -or (Get-FileHash $_.FullName).Hash -ne (Get-FileHash $dst).Hash) { Copy-Item $_.FullName $dst -Force }
    }
}
git add -A 2>$null
$changes = git diff --cached --name-only
if ($changes) {
    $files = ($changes | Select-Object -First 8) -join ", "
    git commit -q -m "Local change: $files" 2>&1 | Out-Null
    L "committed: $files"
}
# Conflicts are resolved automatically in favour of the local folder ("-X theirs" during a
# rebase = the local commit being replayed). Generated files (docs/guide.html, docs/config.js)
# are rebuilt in the cloud right after the push anyway, so nothing is lost.
$pull = git pull --rebase --autostash -X theirs -q origin main 2>&1
if ($LASTEXITCODE -ne 0) {
    git rebase --abort 2>$null
    L "rebase failed, trying a merge (local wins): $pull"
    $pull = git pull --no-rebase --autostash -X ours --no-edit -q origin main 2>&1
    if ($LASTEXITCODE -ne 0) {
        git merge --abort 2>$null
        L "PULL CONFLICT - could not merge automatically: $pull"
        exit 1
    }
}
$ahead = git rev-list --count origin/main..HEAD 2>$null
if ([int]$ahead -gt 0) {
    $push = git push -q origin main 2>&1
    if ($LASTEXITCODE -eq 0) { L "pushed $ahead commit(s)" } else { L "PUSH FAILED: $push" }
}
# heartbeat: last time the sync ran (local only, not uploaded)
"$(Get-Date -Format s)  ok  local=$(git rev-parse --short HEAD) github=$(git rev-parse --short origin/main 2>$null)" | Out-File -Encoding utf8 (Join-Path $PSScriptRoot "sync_last.txt")

