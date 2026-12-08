---
authors: ShutdownRepo
category: impacket
---

# esentutl.py

[esentutl.py](https://github.com/fortra/impacket/blob/master/examples/esentutl.py) is an Extensible Storage Engine (ESE/JET) utility. It dumps the catalog, pages and tables of an ESE database file (the format used by `NTDS.dit`, the SCCM/WSUS databases, browser credential stores, etc.).

## Usage

* positional `databaseFile`: the ESE database to open.
* `-page N`: open/dump a specific page.
* `-table NAME`: dump a specific table.

```bash
# Dump the catalog of an ESE database
esentutl.py database.edb
```

```bash
# Dump a specific table
esentutl.py -table datatable ntds.dit
```
