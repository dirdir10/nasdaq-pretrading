@echo off
rem Registers only the automatic folder sync (every 5 minutes). Safe to run again.
chcp 65001 >nul
title Nasdaq Agent - folder sync setup
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\register_sync.ps1"
echo.
pause
