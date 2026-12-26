; Bộ cài Windows. Cài cho người dùng hiện tại, không cần quyền quản trị. Chạy qua dong-goi.js
Unicode true
SetCompressor /SOLID lzma
SetCompressorDictSize 64
!include "MUI2.nsh"
!define KHOA "Software\Microsoft\Windows\CurrentVersion\Uninstall\TramInPhotoGif"
!define EXE "Tram In PhotoGif.exe"
Name "Trạm in PhotoGif"
OutFile "${RA}"
InstallDir "$LOCALAPPDATA\Programs\TramInPhotoGif"
RequestExecutionLevel user
ManifestDPIAware true
!define MUI_ICON "${ICO}"
!define MUI_UNICON "${ICO}"
!define MUI_FINISHPAGE_RUN "$INSTDIR\${EXE}"
!define MUI_FINISHPAGE_RUN_TEXT "Mở Trạm in ngay"
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Vietnamese"
VIProductVersion "${BAN}.0"
VIAddVersionKey /LANG=${LANG_VIETNAMESE} "ProductName" "Trạm in PhotoGif"
VIAddVersionKey /LANG=${LANG_VIETNAMESE} "FileDescription" "Cài Trạm in PhotoGif"
VIAddVersionKey /LANG=${LANG_VIETNAMESE} "FileVersion" "${BAN}"
VIAddVersionKey /LANG=${LANG_VIETNAMESE} "LegalCopyright" "PhotoGif"

!macro DONGAPP ; đóng app đang chạy để thay được tệp
  nsExec::Exec 'taskkill /IM "${EXE}" /T /F'
  Pop $0
  Sleep 1200
!macroend

Section
  !insertmacro DONGAPP
  RMDir /r "$INSTDIR\resources"
  SetOutPath "$INSTDIR"
  File /r "${NGUON}/*"
  WriteUninstaller "$INSTDIR\Go cai dat.exe"
  CreateShortCut "$DESKTOP\Trạm in PhotoGif.lnk" "$INSTDIR\${EXE}"
  CreateShortCut "$SMPROGRAMS\Trạm in PhotoGif.lnk" "$INSTDIR\${EXE}"
  WriteRegStr HKCU "${KHOA}" "DisplayName" "Trạm in PhotoGif"
  WriteRegStr HKCU "${KHOA}" "DisplayVersion" "${BAN}"
  WriteRegStr HKCU "${KHOA}" "Publisher" "PhotoGif"
  WriteRegStr HKCU "${KHOA}" "DisplayIcon" "$INSTDIR\${EXE}"
  WriteRegStr HKCU "${KHOA}" "UninstallString" '"$INSTDIR\Go cai dat.exe"'
  WriteRegDWORD HKCU "${KHOA}" "NoModify" 1
  WriteRegDWORD HKCU "${KHOA}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  !insertmacro DONGAPP
  Delete "$DESKTOP\Trạm in PhotoGif.lnk"
  Delete "$SMPROGRAMS\Trạm in PhotoGif.lnk"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "TramInPhotoGif"
  DeleteRegKey HKCU "${KHOA}"
  RMDir /r "$APPDATA\Tram In PhotoGif"
  RMDir /r "$INSTDIR"
SectionEnd
