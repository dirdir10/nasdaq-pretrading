@echo off
rem ===================================================================
rem  Nasdaq Pre-Trading Agent - installer
rem  Double-click this file. Safe to run again at any time.
rem ===================================================================
chcp 65001 >nul
title Nasdaq Pre-Trading Agent - Install
cd /d "%~dp0"

where powershell >nul 2>nul
if errorlevel 1 (
    echo Windows PowerShell was not found on this computer.
    pause
    exit /b 1
)
if not exist "%~dp0tools\install.ps1" (
    echo tools\install.ps1 is missing. Make sure all agent files are in this folder.
    pause
    exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\install.ps1"
if errorlevel 1 (
    echo.
    echo The installer stopped with an error. Copy the text above and send it for a fix.
    pause
    exit /b 1
)
exit /b 0
