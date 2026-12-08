---
authors: ShutdownRepo
category: impacket
---

# findDelegation.py

[findDelegation.py](https://github.com/fortra/impacket/blob/master/examples/findDelegation.py) enumerates Kerberos [delegation](https://www.thehacker.recipes/ad/movement/kerberos/delegations) relationships in a domain: unconstrained, constrained (with/without protocol transition) and resource-based constrained delegation. It is a quick way to find delegation-based privilege escalation paths.

## Commons

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

* `-user USER`: query a specific account only.
* `-target-domain DOMAIN`: query another domain (across a trust).
* `-disabled`: include disabled accounts.

```bash
# List delegation relationships in the domain
findDelegation.py -dc-ip "$DC_IP" 'DOMAIN/user:password'
```

> [!TIP]
> See [Kerberos delegations on The Hacker Recipes](https://www.thehacker.recipes/ad/movement/kerberos/delegations).
