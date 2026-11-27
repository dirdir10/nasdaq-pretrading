@echo off
rem Uploads the latest fixes, waits for the cloud tests, then (re)starts the 2-year history build + 5-day back-test.
chcp 65001 >nul
title Nasdaq Agent - history build and back-test
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\run_bootstrap.ps1"
echo.
pause
