---
authors: ShutdownRepo
category: impacket
---

# GetADUsers.py

[GetADUsers.py](https://github.com/fortra/impacket/blob/master/examples/GetADUsers.py) queries a domain over LDAP for user accounts and attributes (email, last logon, `pwdLastSet`, etc.). It is the user-oriented counterpart of [GetADComputers.py](getadcomputers.py.md).

## Commons

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

* positional `domain[/username[:password]]`.
* `-user USER`: query a specific user.
* `-all`: include users with no email address and disabled accounts.

```bash
# List all domain users with their attributes
GetADUsers.py -all -dc-ip "$DC_IP" 'DOMAIN/user:password'
```
