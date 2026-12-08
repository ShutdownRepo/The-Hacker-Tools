---
authors: ShutdownRepo
category: impacket
---

# wmiexec.py

[wmiexec.py](https://github.com/fortra/impacket/blob/master/examples/wmiexec.py) opens a **semi-interactive shell** on a remote Windows host through **Windows Management Instrumentation (WMI)**. It is often the preferred Impacket [remote execution](https://www.thehacker.recipes/ad/movement/ntlm/pth) method because it installs no service and drops no binary, making it considerably stealthier than [psexec.py](psexec.py.md).

## Theory

`wmiexec.py` executes each command by calling **`Win32_Process.Create`** over DCOM (TCP 135 + a dynamic RPC port). By default, the command's output is written to a file on the `ADMIN$` share and read back over SMB (445), which is why a semi-interactive shell is possible. With `-nooutput`, no SMB connection is made and no output is retrieved (useful when SMB is filtered or for stealth).

Key properties:

* **No service, no binary on disk** — nothing is written except the (optional) output file.
* commands run as the **authenticated user** (not `SYSTEM`), in a new process each time.
* it is not a true shell: each command spawns a fresh process, so stateful actions (`cd`, environment changes) are emulated client-side.

> [!WARNING]
> Requires **local administrator** privileges on the target and DCOM/WMI reachable (RPC). Although quieter than psexec, WMI process creation (`Win32_Process`) is a well-known detection point.

## Commons

The required positional argument is `[[domain/]username[:password]@]<targetName or address>`.

![](assets/impacket-positional-arg-with-target.png)
required positional argument format{.caption}

<!--@include: ./_auth-options.md-->

## Specificities

* positional `command`: the command to run. If empty, a semi-interactive shell is launched.
* `-shell-type` (`cmd`/`powershell`): command processor for the semi-interactive shell.
* `-nooutput`: do not retrieve output (no SMB connection created).
* `-silentcommand`: run the command directly, without wrapping it in `cmd.exe /Q /c` (no output, but fewer artifacts).
* `-share SHARE`: share used to grab output (default `ADMIN$`).
* `-com-version MAJOR:MINOR`: force a DCOM version (e.g. `5.7`).
* `-codec CODEC`, `-target-ip`, `-keytab`, `-A FILE`: output codec, target IP override, Kerberos keytab, and smbclient-style auth file.

```bash
# Semi-interactive shell in the user's context (cleartext creds)
wmiexec.py "DOMAIN/user:password@target"

# Pass-the-hash
wmiexec.py -hashes ":NThash" "DOMAIN/administrator@target"

# One-shot command, no output retrieval (stealthier, SMB not touched)
wmiexec.py -nooutput "DOMAIN/administrator:password@target" "net user hacker P@ssw0rd /add"

# PowerShell processor
wmiexec.py -shell-type powershell "DOMAIN/administrator:password@target"
```

> [!TIP]
> When output retrieval over `ADMIN$` is blocked but WMI is open, run with `-nooutput` (fire-and-forget). For a `SYSTEM` shell instead of the user context, use [psexec.py](psexec.py.md) or [smbexec.py](smbexec.py.md).
