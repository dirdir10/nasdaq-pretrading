# Registers the hidden "NasdaqAgentSync" task (every 5 minutes) for the current user.
# No administrator rights needed. Safe to run again.
$ErrorActionPreference = "Continue"
$Root = Split-Path $PSScriptRoot -Parent
$vbs = Join-Path $PSScriptRoot "sync_hidden.vbs"
$name = "NasdaqAgentSync"
$ok = $false

# Attempt 1: Task Scheduler cmdlets, time trigger only, run as the current user
#   (an "at log on" trigger is what needed admin rights before)
try {
    $action = New-ScheduledTaskAction -Execute "wscript.exe" -Argument "`"$vbs`"" -WorkingDirectory $Root
    $trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Days 3650)
    $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
    $principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited
    Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Principal $principal -Force -ErrorAction Stop | Out-Null
    $ok = $true
} catch {
    Write-Host "    Task Scheduler cmdlet refused ($($_.Exception.Message.Trim())). Trying schtasks.exe ..." -ForegroundColor Yellow
}

# Attempt 2: schtasks.exe (works for a normal user)
if (-not $ok) {
    $tr = "wscript.exe \`"$vbs\`""
    schtasks /Create /TN $name /TR $tr /SC MINUTE /MO 5 /F 2>&1 | ForEach-Object { Write-Host "    $_" }
    $ok = ($LASTEXITCODE -eq 0)
}

# Verify that the task really exists
schtasks /Query /TN $name 2>$null | Out-Null
if ($ok -and $LASTEXITCODE -eq 0) {
    Write-Host "    OK  Task '$name' registered (every 5 minutes, hidden)" -ForegroundColor Green
    schtasks /Run /TN $name 2>$null | Out-Null   # first sync right away
    exit 0
}
Write-Host "    FAILED: could not register the sync task. Right-click sync_setup.bat > Run as administrator." -ForegroundColor Red
exit 1
