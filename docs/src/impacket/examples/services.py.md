---
authors: ShutdownRepo
category: impacket
---

# services.py

[services.py](https://github.com/fortra/impacket/blob/master/examples/services.py) manages Windows services remotely over MS-SCMR: list, query, start, stop, create, delete and change services. Creating/altering a service that runs a chosen binary is a direct local-admin-to-SYSTEM execution primitive (the mechanism behind [psexec.py](psexec.py.md)).

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* sub-commands: `list`, `query`, `start`, `stop`, `delete`, `create`, `change` (`config`, `status`).
* `-name NAME`, `-display NAME`, `-path BINPATH`, `-service_type`, `-start_type`, `-start_name`/`-password`: service parameters.
* `-target-ip`, `-port` (`139`/`445`).

```bash
# List services
services.py 'DOMAIN/administrator:password@target' list
```

```bash
# Create a service pointing at a binary
services.py 'DOMAIN/administrator:password@target' create -name 'svc' -display 'svc' -path 'C:\Windows\Temp\payload.exe'
```
