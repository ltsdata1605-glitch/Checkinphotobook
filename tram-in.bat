@echo off
rem Mo Tram in PhotoGif 910: in thang ra may in mac dinh, khong hien hop thoai in
set "TRINH="
for %%P in ("%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LocalAppData%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe") do if not defined TRINH if exist %%P set "TRINH=%%~P"
if not defined TRINH (
  echo Khong thay Chrome hoac Edge tren may nay.
  pause
  exit /b 1
)
start "" "%TRINH%" --kiosk-printing --user-data-dir="%LocalAppData%\TramIn910" --no-first-run --no-default-browser-check --disable-backgrounding-occluded-windows --disable-renderer-backgrounding --app=https://ltsdata1605-glitch.github.io/Checkinphotobook/tram.html
