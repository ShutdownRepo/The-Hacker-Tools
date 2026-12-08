---
authors: ShutdownRepo
category: impacket
---

# rbcd.py

[rbcd.py](https://github.com/fortra/impacket/blob/master/examples/rbcd.py) reads, writes, removes or flushes the `msDS-AllowedToActOnBehalfOfOtherIdentity` attribute of an account over LDAP. This attribute is what makes [Resource-Based Constrained Delegation (RBCD)](https://www.thehacker.recipes/ad/movement/kerberos/delegations/rbcd) possible: writing a controlled account into a target's attribute lets that account impersonate any user to the target through S4U2self + S4U2proxy.

## Common options

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

The authenticated principal is the positional `domain.local/username[:password]`.

* `-delegate-to`: the target account whose `msDS-AllowedToActOnBehalfOfOtherIdentity` is read/edited (the resource to be impersonated on).
* `-delegate-from`: the attacker-controlled account to authorize (only with `-action write`). It must have an SPN (e.g. a computer account, or a user account created with [addcomputer.py](addcomputer.py.md)).
* `-action`: `read` (default), `write`, `remove` or `flush` (clears the attribute entirely).

```bash
# Read the current RBCD configuration of a target
rbcd.py -action read -delegate-to "TARGET$" -dc-ip "$DC_IP" "DOMAIN/user:password"

# Authorize a controlled computer account to delegate to the target
rbcd.py -action write -delegate-from "CONTROLLED$" -delegate-to "TARGET$" -dc-ip "$DC_IP" "DOMAIN/user:password"
```

> [!TIP]
> Requires `GenericWrite`/`GenericAll`/`WriteProperty` over the target. After writing, obtain an impersonation ST with [getST.py](getst.py.md) `-impersonate`. See [RBCD on The Hacker Recipes](https://www.thehacker.recipes/ad/movement/kerberos/delegations/rbcd).
