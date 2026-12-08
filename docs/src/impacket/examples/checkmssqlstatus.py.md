---
authors: ShutdownRepo
category: impacket
---

# checkMSSQLStatus.py

[checkMSSQLStatus.py](https://github.com/fortra/impacket/blob/master/examples/checkMSSQLStatus.py) checks the reachability and connection status of a Microsoft SQL Server instance. It is a lightweight probe to confirm an [MSSQL](https://www.thehacker.recipes/infra/mssql) target is up and accepting connections before using [mssqlclient.py](mssqlclient.py.md).

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

The target is the positional `[[domain/]username[:password]@]<targetName or address>`.

* `-port`: MSSQL port (default `1433`).
* `-target-ip`: target IP, overriding name resolution.

```bash
# Probe an MSSQL instance
checkMSSQLStatus.py -port 1433 "DOMAIN/user:password@sql-server"
```
