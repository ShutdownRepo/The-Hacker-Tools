---
authors: ShutdownRepo
category: impacket
---

# wmiquery.py

[wmiquery.py](https://github.com/fortra/impacket/blob/master/examples/wmiquery.py) runs WQL queries against a target over WMI/DCOM, for remote enumeration (installed software, services, sessions, AV products, etc.) without executing commands.

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `[[domain/]username[:password]@]target`.
* `-namespace NS` (default `//./root/cimv2`).
* `-file FILE`: run queries from a file.
* `-rpc-auth-level` (`integrity`/`privacy`/`default`), `-com-version`.

```bash
# Query running processes over WMI
wmiquery.py 'DOMAIN/user:password@target' 'SELECT Name,ProcessId FROM Win32_Process'
```
