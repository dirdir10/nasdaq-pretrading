' Runs tools\dispatch.ps1 without a window. Argument: workflow file name (default morning.yml).
Set fso = CreateObject("Scripting.FileSystemObject")
here = fso.GetParentFolderName(WScript.ScriptFullName)
wf = "morning.yml"
If WScript.Arguments.Count > 0 Then wf = WScript.Arguments(0)
CreateObject("WScript.Shell").Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -File """ & here & "\dispatch.ps1"" -Workflow " & wf, 0, False
