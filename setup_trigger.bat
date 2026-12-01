@echo off
rem Sets up precise start times for the agent (cron-job.org in the cloud + backup on this PC).
chcp 65001 >nul
title Nasdaq Agent - precise trigger setup
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\setup_trigger.ps1"
echo.
pause
