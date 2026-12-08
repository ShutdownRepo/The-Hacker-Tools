---
authors: ShutdownRepo
category: impacket
---

# GetLAPSPassword.py

[GetLAPSPassword.py](https://github.com/fortra/impacket/blob/master/examples/GetLAPSPassword.py) reads [LAPS](https://www.thehacker.recipes/ad/movement/credentials/dumping/laps) passwords from LDAP. When an account is allowed to read the local administrator password managed by LAPS for one or more computers, this script retrieves it, giving local admin on those hosts.

## Common options

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

The positional argument is `domain[/username[:password]]`.

* `-computer`: target a specific computer by name (otherwise all readable entries are returned).
* `-o`/`-outputfile`: write results to a file.

```bash
# Dump every LAPS password the account can read
GetLAPSPassword.py -dc-ip "$DC_IP" "DOMAIN/user:password"

# Read the LAPS password of a single computer
GetLAPSPassword.py -computer "TARGET$" -dc-ip "$DC_IP" "DOMAIN/user:password"
```

> [!TIP]
> Both legacy LAPS (`ms-Mcs-AdmPwd`) and Windows LAPS (`msLAPS-Password`, including encrypted passwords) are handled. See [LAPS on The Hacker Recipes](https://www.thehacker.recipes/ad/movement/credentials/dumping/laps).
