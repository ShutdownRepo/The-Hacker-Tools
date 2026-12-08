---
authors: ShutdownRepo
category: impacket
---

# badsuccessor.py

[badsuccessor.py](https://github.com/fortra/impacket/blob/master/examples/badsuccessor.py) exploits **delegated Managed Service Accounts (dMSA)** — the "BadSuccessor" technique. By creating or modifying a dMSA and setting its `msDS-ManagedAccountPrecededByLink` to a privileged account, an attacker who can create objects in an OU can have the KDC issue the dMSA a PAC inheriting the target's privileges, effectively impersonating Domain Admins, Domain Controllers or Protected Users.

## Common options

<!--@include: ./_auth-options.md-->


## Specificities

The positional `account` is used to authenticate to the DC.

* `-action`: `add` (needs `-target-ou`), `delete`, `modify` (needs `-dmsa-name`, `-target-ou`, `-target-account`) or `search`.
* `-dmsa-name`: the dMSA to create/operate on (random if omitted).
* `-target-ou`: the OU in which dMSA creation is attempted.
* `-target-account`: DN of the account to inherit from (set on `msDS-ManagedAccountPrecededByLink`).
* `-principals-allowed`: who may retrieve the managed password (defaults to the current user).
* `-dns-hostname`, `-method` (`LDAP`/`LDAPS`), `-port` (`389`/`636`), `-baseDN`: object and connection options.

```bash
# Search for OUs where dMSA creation is possible
badsuccessor.py -action search "DOMAIN/user:password"

# Create a dMSA that inherits a Domain Admin's privileges
badsuccessor.py -action add -target-ou "OU=weakOU,DC=domain,DC=local" -target-account "CN=Administrator,CN=Users,DC=domain,DC=local" "DOMAIN/user:password"
```

> [!WARNING]
> BadSuccessor requires write access to an OU and a domain where dMSAs are available (Windows Server 2025 schema). It is a high-impact privilege escalation; use only with authorization.
