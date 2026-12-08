---
authors: ShutdownRepo
category: impacket
---

# dcomexec.py

[dcomexec.py](https://github.com/fortra/impacket/blob/master/examples/dcomexec.py) opens a **semi-interactive shell** on a remote Windows host through **DCOM** objects. It is similar to [wmiexec.py](wmiexec.py.md) but triggers execution through different DCOM endpoints, which is useful when WMI is monitored or restricted.

## Theory

Instead of WMI's `Win32_Process`, `dcomexec.py` instantiates a DCOM application object exposing a method that ultimately runs a command. Three objects are supported:

* `ShellWindows` (default)
* `ShellBrowserWindow`
* `MMC20` (`MMC20.Application`, the classic "MMC20.Application.Document.ActiveView.ExecuteShellCommand" lateral movement primitive)

Like wmiexec, command output is grabbed from the `ADMIN$` share over SMB unless `-nooutput` is given, no service is created and no binary is dropped. Execution happens in the **authenticated user's** context.

> [!WARNING]
> Requires **local administrator** privileges and DCOM reachable (RPC, TCP 135 + dynamic port). Different DCOM objects have different detection footprints; `MMC20` in particular is a well-documented technique.

## Commons

The required positional argument is `[[domain/]username[:password]@]<targetName or address>`.

![](assets/impacket-positional-arg-with-target.png)
required positional argument format{.caption}

<!--@include: ./_auth-options.md-->

## Specificities

* positional `command`: the command to run. If empty, a semi-interactive shell is launched.
* `-object` (`ShellWindows`/`ShellBrowserWindow`/`MMC20`): the DCOM object used to execute (default `ShellWindows`).
* `-shell-type` (`cmd`/`powershell`): command processor for the semi-interactive shell.
* `-nooutput`: do not retrieve output (no SMB connection created).
* `-silentcommand`: run the command without wrapping it in `cmd.exe` (no output, cannot use `dir`/`cd`/etc.).
* `-share SHARE` (default `ADMIN$`), `-com-version MAJOR:MINOR`, `-codec CODEC`, `-keytab`, `-A FILE`: output share, DCOM version, codec, Kerberos keytab, smbclient-style auth file.

```bash
# Semi-interactive shell via the default ShellWindows object
dcomexec.py "DOMAIN/user:password@target"

# Use the MMC20.Application object
dcomexec.py -object MMC20 "DOMAIN/administrator:password@target"

# Pass-the-hash, one-shot command
dcomexec.py -hashes ":NThash" "DOMAIN/administrator@target" "whoami"
```

> [!TIP]
> If one DCOM object is blocked or detected, try another with `-object`. For the WMI equivalent, see [wmiexec.py](wmiexec.py.md).
