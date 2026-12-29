// kill.js - stops whichever overlay (brave/chrome/edge/firefox/librewolf/roblox app) is running, silently.
(function () {
  var fso = new ActiveXObject('Scripting.FileSystemObject');
  var pidPath = fso.GetSpecialFolder(2) + '\\bravejs\\overlay.pid';
  try {
    if (fso.FileExists(pidPath)) {
      var f = fso.OpenTextFile(pidPath, 1);
      var txt = f.ReadAll();
      f.Close();
      var pid = parseInt(txt.replace(/\D+/g, ''), 10);
      if (pid) {
        var wmi = GetObject('winmgmts:{impersonationLevel=impersonate}!\\\\.\\root\\cimv2');
        var proc = wmi.Get('Win32_Process.Handle="' + pid + '"');
        if (proc && ('' + proc.Name).toLowerCase() === 'powershell.exe') proc.Terminate();
      }
    }
  } catch (e) {}
  try { if (fso.FileExists(pidPath)) fso.DeleteFile(pidPath, true); } catch (e) {}
})();
