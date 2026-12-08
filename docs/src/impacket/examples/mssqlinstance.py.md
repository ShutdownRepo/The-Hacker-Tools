---
authors: ShutdownRepo
category: impacket
---

# mssqlinstance.py

[mssqlinstance.py](https://github.com/fortra/impacket/blob/master/examples/mssqlinstance.py) asks a host (over the SQL Server Browser service, UDP 1434) for the MSSQL instances it is running, with their names, versions and ports.

## Usage

* positional `host`.
* `-timeout N`: time to wait for the answer.

```bash
# Enumerate MSSQL instances on a host
mssqlinstance.py 10.0.0.20
```
