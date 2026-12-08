@echo off
chcp 65001 > nul
title chat-overdrive-bridge - Chrome CDP Debug
color 0B

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0..\scripts\start-chrome-debug.ps1" %*
exit /b %ERRORLEVEL%
