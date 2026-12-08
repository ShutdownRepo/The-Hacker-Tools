---
authors: ShutdownRepo
category: impacket
---

# CheckLDAPStatus.py

[CheckLDAPStatus.py](https://github.com/fortra/impacket/blob/master/examples/CheckLDAPStatus.py) enumerates the **LDAP signing and channel binding** configuration of a domain's controllers. These two settings determine whether [LDAP/LDAPS relay](https://www.thehacker.recipes/ad/movement/ntlm/relay) is possible, so this check tells an operator whether a relay path to LDAP is likely to succeed.

## Common options

<!--@include: ./_auth-options.md-->


## Specificities

* `-domain`: the domain name to enumerate (its DCs are discovered and probed).
* `-timeout`: DNS timeout.

```bash
# Check LDAP signing / channel binding across the domain's DCs
CheckLDAPStatus.py -domain "DOMAIN.LOCAL" "DOMAIN/user:password"
```

> [!TIP]
> If signing is not enforced (LDAP) or channel binding is not required (LDAPS), relaying to LDAP is on the table — see [NTLM relay on The Hacker Recipes](https://www.thehacker.recipes/ad/movement/ntlm/relay).
