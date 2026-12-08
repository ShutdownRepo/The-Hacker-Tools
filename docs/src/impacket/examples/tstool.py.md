---
authors: ShutdownRepo
category: impacket
---

# tstool.py

[tstool.py](https://github.com/fortra/impacket/blob/master/examples/tstool.py) is a Terminal Services (RDP sessions) manipulation tool. Over the target's Terminal Services RPC interfaces it can enumerate sessions and processes, disconnect/log off sessions, send messages, remotely shadow a session, and shut down or reboot the host.

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

The target is the positional `[[domain/]username[:password]@]<targetName or address>`, followed by a sub-command:

* `tasklist` / `taskkill` (`-pid`, `-name`): list or kill processes.
* `qwinsta`: enumerate Terminal Services sessions.
* `tsdiscon` (`-session`): disconnect a session; `logoff` (`-session`, `-logoff`): log it off.
* `msg` (`-session`, `-title`, `-message`): pop a message box in a session.
* `shadow` (`-session`, `-control`, `-prompt`): remotely view/control a session.
* `shutdown` (`-shutdown`, `-reboot`, `-poweroff`, `-logoff`): power actions.
* `-target-ip`, `-port` (`139`/`445`), `-v`: connection/verbosity options.

```bash
# Enumerate RDP sessions on a target
tstool.py "DOMAIN/administrator:password@target" qwinsta

# Shadow (take control of) a session
tstool.py "DOMAIN/administrator:password@target" shadow -session 2 -control
```

> [!WARNING]
> Session shadowing and remote power actions are highly visible to the host's users. Local admin rights are required.
