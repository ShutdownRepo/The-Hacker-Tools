---
authors: ShutdownRepo
category: impacket
---

# attrib.py

[attrib.py](https://github.com/fortra/impacket/blob/master/examples/attrib.py) queries and modifies the attributes of a file or directory on a remote SMB share (read-only, hidden, system, archive, compressed, encrypted, etc.), mirroring the Windows `attrib` command. It is useful to hide dropped files, clear the read-only flag, or inspect a file's attributes remotely.

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

Positional arguments are the `target`, the `share`, and the `path` within that share.

* `-r`/`-H`/`-s`/`-a`/`-n`/`-c`/`-o`/`-e`: set read-only, hidden, system, archive, normal (clears all), compressed, offline or encrypted. Without any flag, the current attributes are queried.
* `-p`/`--port`, `-target-ip`, `-t`/`--timeout`: connection options.

```bash
# Query a file's attributes
attrib.py "DOMAIN/user:password@target" C$ "Windows\\Temp\\payload.exe"

# Mark it hidden + system
attrib.py -H -s "DOMAIN/user:password@target" C$ "Windows\\Temp\\payload.exe"
```
