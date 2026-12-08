---
authors: ShutdownRepo
category: impacket
---

# psexec.py

[psexec.py](https://github.com/fortra/impacket/blob/master/examples/psexec.py) opens a **semi-interactive shell** on a remote Windows host, reproducing the behaviour of Sysinternals' PsExec. It is one of Impacket's [remote command execution](https://www.thehacker.recipes/ad/movement/ntlm/pth) tools, alongside [smbexec.py](smbexec.py.md), [atexec.py](atexec.py.md), [wmiexec.py](wmiexec.py.md) and [dcomexec.py](dcomexec.py.md).

## Theory

`psexec.py` works entirely over **SMB** (TCP 445):

1. it uploads a service executable (the embedded **RemComSvc**, or a binary supplied with `-file`) to a writable share (`ADMIN$` by default);
2. it creates and starts a Windows service (via the [Service Control Manager](https://learn.microsoft.com/en-us/windows/win32/services/service-control-manager), MS-SCMR) pointing at that binary;
3. the service relays stdin/stdout over a named pipe, giving an interactive shell;
4. on exit, the service is stopped and deleted and the binary removed.

Because it runs through a service, the shell executes as **`NT AUTHORITY\SYSTEM`**. This is the loudest of the exec methods: it **drops a binary on disk** and **creates a service** (Windows event ID `7045`), both of which are heavily monitored.

> [!WARNING]
> Requires **local administrator** privileges on the target, SMB (445) reachable, and remote service management allowed (default for local admins). Dropping a binary and creating a service are high-signal events for EDR/SOC.

## Commons

The required positional argument is `[[domain/]username[:password]@]<targetName or address>`.

![](assets/impacket-positional-arg-with-target.png)
required positional argument format{.caption}

<!--@include: ./_auth-options.md-->

## Specificities

* positional `command`: the command to execute (defaults to `cmd.exe`, giving an interactive shell). With `-c`, this becomes the arguments passed to the uploaded file.
* `-c FILE`: copy a local file to the target and execute it (arguments are taken from the `command` positional).
* `-path PATH`: the remote path of an existing command to execute.
* `-file BINARY`: use an alternative service binary instead of the built-in RemCom (must not require the CRT).
* `-service-name NAME`: use a fixed service name instead of a random one.
* `-remote-binary-name NAME`: the name the uploaded executable gets on the target.
* `-codec CODEC`: output codec (match the target's codepage via `chcp.com`).
* `-port` (`139`/`445`), `-target-ip`, `-keytab`: connection/Kerberos options.

```bash
# Semi-interactive SYSTEM shell (cleartext creds)
psexec.py "DOMAIN/user:password@target"

# Pass-the-hash
psexec.py -hashes ":NThash" "DOMAIN/administrator@target"

# Run a single command
psexec.py "DOMAIN/administrator:password@target" "whoami /all"

# Blend in with a chosen service / binary name
psexec.py -service-name "Netman" -remote-binary-name "svc.exe" "DOMAIN/administrator:password@target"
```

> [!TIP]
> For a quieter alternative that drops no binary, prefer [wmiexec.py](wmiexec.py.md) (runs in the user context, no service) or [smbexec.py](smbexec.py.md) (service, but no binary on disk).
