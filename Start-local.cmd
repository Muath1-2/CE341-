@echo off
setlocal
pushd "%~dp0" || goto folder_error
if not exist "%~dp0serve.ps1" goto missing_server
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" %*
set "ce341Exit=%errorlevel%"
popd
if "%ce341Exit%"=="0" exit /b 0
echo.
echo CE341 could not start. Read the error above. Administrator access is not normally needed.
pause
exit /b %ce341Exit%
:missing_server
popd
echo Missing serve.ps1. Extract the complete ZIP before running Start-local.cmd.
pause
exit /b 1
:folder_error
echo Cannot access the project folder. Extract the ZIP to a folder you can read, then try again.
pause
exit /b 1
