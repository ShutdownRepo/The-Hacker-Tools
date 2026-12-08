---
authors: ShutdownRepo
category: impacket
---

# mimikatz.py

[mimikatz.py](https://github.com/fortra/impacket/blob/master/examples/mimikatz.py) is a client for Mimikatz's remote command protocol: it connects to a running Mimikatz instance acting as a server and drives it over SMB/named-pipe. It is unrelated to running Mimikatz locally; see the [Mimikatz section](../../mimikatz/index.md) for the tool itself.

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `[[domain/]username[:password]@]target`.
* `-file FILE`: a file of commands to feed the mini-shell.
* `-target-ip`.

```bash
# Connect to a remote Mimikatz server
mimikatz.py 'DOMAIN/administrator:password@target'
```
