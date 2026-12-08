---
authors: ShutdownRepo
category: impacket
---

# machine_role.py

[machine_role.py](https://github.com/fortra/impacket/blob/master/examples/machine_role.py) retrieves a host's role (standalone workstation/server, domain member, or domain controller) along with its primary domain details, over SMB. It is a quick way to tell whether a given machine is a DC and which domain it belongs to.

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

The target is the positional `[[domain/]username[:password]@]<targetName or address>`.

* `-target-ip`: target IP, overriding name resolution.
* `-port`: SMB port (`139` or `445`).

```bash
# Determine a host's role and primary domain
machine_role.py "DOMAIN/user:password@target"
```
