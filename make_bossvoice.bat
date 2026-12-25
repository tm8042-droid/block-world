@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PY=
py -3 --version >nul 2>&1 && set PY=py -3
if not defined PY python --version >nul 2>&1 && set PY=python
if not defined PY (
  echo Python is not installed. Install it from https://www.python.org/downloads/
  echo Check "Add python.exe to PATH" during setup, then run this file again.
  pause
  exit /b 1
)
%PY% -m pip install --upgrade edge-tts
%PY% make_bossvoice.py
pause
