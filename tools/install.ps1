# ===================================================================
#  Nasdaq Pre-Trading Agent - one-time installer (Windows 11)
#  Right-click > "Run with PowerShell", or from a terminal:
#     powershell -ExecutionPolicy Bypass -File tools\install.ps1
#  Safe to run again: every step checks what is already done.
# ===================================================================
# "Continue": in Windows PowerShell 5.1, "Stop" turns any text that git/gh print on
# stderr (even harmless warnings or an expected "not found") into a fatal error.
# Failures are detected explicitly with Must / $LASTEXITCODE instead.
$ErrorActionPreference = "Continue"
$Root = Split-Path $PSScriptRoot -Parent
Set-Location $Root
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

function Step($n, $t) { Write-Host ""; Write-Host "[$n] $t" -ForegroundColor Cyan }
function Ok($t) { Write-Host "    OK  $t" -ForegroundColor Green }
function Info($t) { Write-Host "    $t" }
function RefreshPath { $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User") }
function Need($cmd, $id) {
    if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
        Info "Installing $id ..."
        winget install --id $id -e --silent --accept-source-agreements --accept-package-agreements | Out-Null
        RefreshPath
    }
    if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) { throw "$cmd is still missing. Install $id manually and run again." }
    Ok "$cmd found"
}
function Must($what) { if ($LASTEXITCODE -ne 0) { Write-Host "    FAILED: $what (exit code $LASTEXITCODE)" -ForegroundColor Red; Read-Host "Press Enter to close"; exit 1 } }
function ReadSecret($prompt) {
    $s = Read-Host $prompt -AsSecureString
    return [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))
}

Step 1 "Tools: Git and GitHub CLI"
Need git "Git.Git"
Need gh "GitHub.cli"

Step 2 "Sign in to GitHub (a browser window opens the first time)"
gh auth status 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) { gh auth login --web --git-protocol https --scopes "repo,workflow"; Must "GitHub sign-in" }
# uploading workflow files needs the "workflow" permission on the login
$authInfo = (gh auth status 2>&1 | Out-String)
if ($authInfo -notmatch "workflow") {
    Info "Adding the 'workflow' permission to the GitHub login (browser may open)..."
    gh auth refresh -h github.com -s repo,workflow; Must "GitHub permission refresh"
}
gh auth setup-git 2>$null | Out-Null
$Owner = (gh api user --jq .login 2>$null)
if (-not $Owner) { Write-Host "    FAILED: could not read the GitHub user name" -ForegroundColor Red; Read-Host "Press Enter to close"; exit 1 }
$Owner = $Owner.Trim()
Ok "Signed in as $Owner"

Step 3 "Repository name"
$Repo = Read-Host "    Repository name [nasdaq-pretrading]"
if ([string]::IsNullOrWhiteSpace($Repo)) { $Repo = "nasdaq-pretrading" }
$cfg = Get-Content config.yaml -Raw -Encoding UTF8
$cfg = $cfg -replace '(?m)^(\s*owner:\s*)".*?"', "`$1`"$Owner`""
$cfg = $cfg -replace '(?m)^(\s*repo:\s*)".*?"', "`$1`"$Repo`""
[IO.File]::WriteAllText("$Root\config.yaml", $cfg, (New-Object Text.UTF8Encoding $false))
$js = "// Generated from config.yaml by tools/build_docs.py - do not edit by hand.`nwindow.AGENT_CONFIG = {`"owner`": `"$Owner`", `"repo`": `"$Repo`", `"branch`": `"data`"};`n"
[IO.File]::WriteAllText("$Root\docs\config.js", $js, (New-Object Text.UTF8Encoding $false))
Ok "config.yaml and docs/config.js updated ($Owner/$Repo)"

Step 4 "Upload the folder to GitHub (public repository: GitHub Actions minutes are free)"
if (-not (Test-Path .git)) { git init -q; git branch -M main }
# GitHub runs workflows only from .github\workflows; the editable copies live in .\workflows
New-Item -ItemType Directory -Force ".github\workflows" | Out-Null
Copy-Item "workflows\*.yml" ".github\workflows\" -Force
git config user.name  $Owner
git config user.email "$Owner@users.noreply.github.com"
git config core.safecrlf false          # silence the harmless "LF will be replaced by CRLF" warnings
git add -A 2>$null
git diff --cached --quiet 2>$null
if ($LASTEXITCODE -ne 0) { git commit -q -m "Install / update from $env:COMPUTERNAME" 2>$null; Must "git commit" }
gh repo view "$Owner/$Repo" 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
    Info "Creating repository $Owner/$Repo ..."
    gh repo create "$Owner/$Repo" --public --description "Nasdaq pre-market scanning agent" 2>&1 | Out-Null
    Must "create repository $Owner/$Repo"
    $fresh = $true
} else { $fresh = $false }
$url = "https://github.com/$Owner/$Repo.git"
git remote get-url origin 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) { git remote add origin $url } else { git remote set-url origin $url }
if (-not $fresh) { git pull --rebase --autostash origin main 2>$null | Out-Null }
git push -u origin main 2>&1 | ForEach-Object { Info "$_" }
Must "upload to GitHub (git push)"
Ok "Code is on https://github.com/$Owner/$Repo"

Step 5 "Secrets (stored encrypted in GitHub, never in the folder)"
$existing = (gh secret list -R "$Owner/$Repo" 2>$null) -join "`n"
function SetSecret($name, $value) {
    if (-not $value) { return }
    $value | gh secret set $name -R "$Owner/$Repo" 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) { Ok "secret $name saved" } else { Write-Host "    could not save $name - run the installer again" -ForegroundColor Yellow }
}
if ($existing -notmatch "ALPACA_KEY_ID") {
    Info "Alpaca (free): https://alpaca.markets > sign up > Paper Trading > API Keys > Generate"
    SetSecret "ALPACA_KEY_ID" (Read-Host "    Alpaca API Key ID")
    SetSecret "ALPACA_SECRET_KEY" (ReadSecret "    Alpaca Secret Key")
} else { Ok "Alpaca keys already set (delete them in GitHub to re-enter)" }
if ($existing -notmatch "TELEGRAM_BOT_TOKEN") {
    Info "Telegram: open @BotFather > /newbot (or reuse an existing bot) > copy the token"
    $tok = ReadSecret "    Telegram bot token"
    SetSecret "TELEGRAM_BOT_TOKEN" $tok
    Read-Host "    Now send any message (e.g. 'hi') to your bot in Telegram, then press Enter"
    try {
        $u = Invoke-RestMethod "https://api.telegram.org/bot$tok/getUpdates"
        $chat = ($u.result | Select-Object -Last 1).message.chat.id
    } catch { $chat = $null }
    if (-not $chat) { $chat = Read-Host "    Could not detect it automatically. Telegram chat id" }
    SetSecret "TELEGRAM_CHAT_ID" "$chat"
    try { Invoke-RestMethod "https://api.telegram.org/bot$tok/sendMessage" -Method Post -Body @{chat_id = $chat; text = "Nasdaq agent connected."} | Out-Null; Ok "test message sent" } catch { Info "test message failed: $_" }
} else { Ok "Telegram already set" }
if ($existing -notmatch "SEC_USER_AGENT") {
    $mail = Read-Host "    Your e-mail (SEC requires a contact in the request header)"
    SetSecret "SEC_USER_AGENT" "nasdaq-pretrading-agent $mail"
}
if ($existing -notmatch "GEMINI_API_KEY") {
    Info "Optional: free Gemini key for smarter news analysis: https://aistudio.google.com/apikey (Enter = skip)"
    SetSecret "GEMINI_API_KEY" (ReadSecret "    Gemini API key (optional)")
}

Step 6 "Dashboard (GitHub Pages) and permissions"
gh api -X POST "repos/$Owner/$Repo/pages" -f "source[branch]=main" -f "source[path]=/docs" 2>$null | Out-Null
gh api -X PUT "repos/$Owner/$Repo/actions/permissions/workflow" -f default_workflow_permissions=write 2>$null | Out-Null
$Url = "https://$Owner.github.io/$Repo/"
Ok "Dashboard: $Url (first publish takes 1-2 minutes)"

Step 7 "First cloud runs: tests, then 2-year history + 5-day back-test"
gh workflow enable morning.yml  -R "$Owner/$Repo" 2>$null | Out-Null
gh workflow enable journal.yml  -R "$Owner/$Repo" 2>$null | Out-Null
gh workflow enable backtest.yml -R "$Owner/$Repo" 2>$null | Out-Null
function RunWorkflow($wf, $extra) {
    for ($i = 1; $i -le 6; $i++) {      # GitHub needs a few seconds to register new workflow files
        gh workflow run $wf -R "$Owner/$Repo" @extra 2>$null | Out-Null
        if ($LASTEXITCODE -eq 0) { Ok "started $wf"; return }
        Start-Sleep -Seconds 10
    }
    Write-Host "    could not start $wf - start it from GitHub > Actions > $wf > Run workflow" -ForegroundColor Yellow
}
RunWorkflow "ci.yml" @()
RunWorkflow "backtest.yml" @("-f", "mode=bootstrap", "-f", "days=5")
Ok "Started. The bootstrap takes 30-60 minutes; progress is shown in the dashboard (Backtest tab) and in Telegram."

Step 8 "Automatic sync of this folder (every 5 minutes, hidden)"
$vbs = Join-Path $Root "tools\sync_hidden.vbs"
$action = New-ScheduledTaskAction -Execute "wscript.exe" -Argument "`"$vbs`""
$t1 = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 5)
$t2 = New-ScheduledTaskTrigger -AtLogOn
$set = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
Register-ScheduledTask -TaskName "NasdaqAgentSync" -Action $action -Trigger @($t1, $t2) -Settings $set -Description "Sync E:\...\Nasdaq pre-trading with GitHub" -Force | Out-Null
Ok "Task 'NasdaqAgentSync' registered"

Step 9 "Desktop shortcut and Chrome"
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LocalAppData\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
$ws = New-Object -ComObject WScript.Shell
$lnk = $ws.CreateShortcut([Environment]::GetFolderPath("Desktop") + "\Nasdaq Agent.lnk")
if ($chrome) { $lnk.TargetPath = $chrome; $lnk.Arguments = $Url } else { $lnk.TargetPath = $Url }
$lnk.Save()
Ok "Shortcut 'Nasdaq Agent' on the desktop"
if ($chrome) { Start-Process $chrome $Url; Start-Process $chrome ($Url + "guide.html") } else { Start-Process $Url }

Write-Host ""
Write-Host "Done. From now on the agent runs by itself every trading morning in the cloud." -ForegroundColor Green
Write-Host "Recommendations: $Url  (final by 09:20 New York) + Telegram."
Read-Host "Press Enter to close"
