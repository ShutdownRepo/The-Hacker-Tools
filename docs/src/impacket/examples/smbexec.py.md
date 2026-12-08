---
authors: ShutdownRepo, PvUL00
category: impacket
---

# smbexec.py

[smbexec.py](https://github.com/fortra/impacket/blob/master/examples/smbexec.py) can be used to execute commands on a remote Windows target by creating and running a temporary service over **SMB**.  
It provides a semi-interactive shell similar to wmiexec.py and dcomexec.py, but the execution mechanism relies on the **Windows Service Control Manager (SCM)**.

> [!WARNING]
> ### Required privileges
>
> To use `smbexec.py`, the following prerequisites must be met on the target:
>
> - **Administrative privileges**
> - **SMB reachable** (TCP 445 is required for service management and output retrieval)
> - **Service Control Manager (SCM) accessible**
>   The authenticated user must be allowed to remotely create/start/delete services (default for local admin)

## Theory

`smbexec.py` works over **SMB** (TCP 445). For each command, it creates a Windows service (via the [Service Control Manager](https://learn.microsoft.com/en-us/windows/win32/services/service-control-manager), MS-SCMR) whose binary path is a `cmd.exe /Q /c` one-liner that runs the command and redirects the output to a file. The output is then read back (from a share on the target, or from a local SMB server). Unlike [psexec.py](psexec.py.md), **no executable is dropped on disk** — but a service is still created per command (Windows event ID `7045`), and the shell runs as **`NT AUTHORITY\SYSTEM`**.

## Commons

The required positional argument is `[[domain/]username[:password]@]<targetName or address>` (e.g. `domain.local/user@dc01`, `domain/user:password@10.10.0.1`).

![](assets/impacket-positional-arg-with-target.png)

<!--@include: ./_auth-options.md-->

## Specificities

* `-mode`: how command output is retrieved.
  - `SHARE` (default): write/read the output via a share on the target (e.g. `C$`, `ADMIN$`).
  - `SERVER`: start a local SMB server on the attacking host and have the target connect back to it (needs root locally, and SMB egress from the target).
* `-share`: the share to grab output from in `SHARE` mode (default `C$`).
* `-shell-type`: `cmd` (default) or `powershell`.
* `-service-name`: use a fixed service name instead of a random one.
* `-codec`: output codec (match the target's codepage via `chcp.com`).
* `-keytab`, `-target-ip`, `-port` (`139`/`445`): Kerberos keytab and connection options.

```bash
# Cleartext authentication
smbexec.py "$DOMAIN"/"$USER":"$PASSWORD"@"$IP"

# Pass-the-hash
smbexec.py -hashes :"$NT_HASH" "$DOMAIN"/"$USER"@"$IP"

# Kerberos authentication
smbexec.py -no-pass -k "$DOMAIN"/"$USER"@"$TARGET"

# PowerShell instead of cmd
smbexec.py -shell-type powershell "$DOMAIN"/"$USER":"$PASSWORD"@"$IP"

# Custom service name
smbexec.py -service-name MyService "$DOMAIN"/"$USER":"$PASSWORD"@"$IP"

# Select share 
smbexec.py -share ADMIN$ "$DOMAIN"/"$USER":"$PASSWORD"@"$IP"
```
