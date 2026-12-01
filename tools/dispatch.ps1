# Starts a GitHub workflow (default: morning.yml) with the GitHub CLI login of this PC.
# Used by the backup scheduled tasks; extra starts are harmless (the agent runs once per day).
param([string]$Workflow = "morning.yml")
$ErrorActionPreference = "Continue"
$Root = Split-Path $PSScriptRoot -Parent
$cfg = Get-Content (Join-Path $Root "config.yaml") -Raw -Encoding UTF8
$owner = [regex]::Match($cfg, '(?m)^\s*owner:\s*"([^"]+)"').Groups[1].Value
$repo = [regex]::Match($cfg, '(?m)^\s*repo:\s*"([^"]+)"').Groups[1].Value
$out = gh workflow run $Workflow -R "$owner/$repo" 2>&1
"$(Get-Date -Format s)  dispatch $Workflow -> exit $LASTEXITCODE $out" | Out-File -Append -Encoding utf8 (Join-Path $PSScriptRoot "dispatch.log")
