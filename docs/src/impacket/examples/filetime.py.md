---
authors: ShutdownRepo
category: impacket
---

# filetime.py

[filetime.py](https://github.com/fortra/impacket/blob/master/examples/filetime.py) queries and modifies the timestamps of a file or directory on a remote SMB share — creation, last-access, last-write and change times. This is a **timestomping** utility: it can copy timestamps from a reference file or set them explicitly, to make dropped files blend in.

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

Positional arguments are the `target`, the `share`, and the `path`.

* `-c`/`-a`/`-w`/`-m`: select which of CreationTime / LastAccessTime / LastWriteTime / ChangeTime to modify.
* `-r`/`--reference <share> <path>`: copy the timestamps from another file.
* `-t`/`--timestamp "YYYY-MM-DD_HH:MM:SS.mmmmmm"`: set an explicit value.
* `-v`/`--validate`: re-query after touching to confirm the change.

```bash
# Query the timestamps of a file
filetime.py "DOMAIN/user:password@target" C$ "Windows\\Temp\\payload.exe"

# Copy timestamps from a legitimate system file onto the dropped one
filetime.py -c -a -w -m -r C$ "Windows\\System32\\kernel32.dll" "DOMAIN/user:password@target" C$ "Windows\\Temp\\payload.exe"
```
