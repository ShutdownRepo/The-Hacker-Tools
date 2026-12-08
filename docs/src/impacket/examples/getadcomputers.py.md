---
authors: ShutdownRepo
category: impacket
---

# GetADComputers.py

[GetADComputers.py](https://github.com/fortra/impacket/blob/master/examples/GetADComputers.py) queries a domain over LDAP for computer accounts and their attributes (OS, OS version, last logon, DNS hostname, etc.). It is the computer-oriented counterpart of [GetADUsers.py](getadusers.py.md), useful for recon and target selection.

## Common options

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

The positional argument is `domain[/username[:password]]`.

* `-user`: request data for a specific computer account instead of all.
* `-resolveIP`: resolve each computer's IP by performing an nslookup on the DC.

```bash
# List all computer accounts with their OS information
GetADComputers.py -dc-ip "$DC_IP" "DOMAIN/user:password"

# Resolve IP addresses as well
GetADComputers.py -resolveIP -dc-ip "$DC_IP" "DOMAIN/user:password"
```
