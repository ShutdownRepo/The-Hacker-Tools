---
authors: ShutdownRepo
category: impacket
---

# dacledit.py

[dacledit.py](https://github.com/fortra/impacket/blob/master/examples/dacledit.py) reads and edits the DACL (Discretionary Access Control List) of an Active Directory object over LDAP. It is the Impacket counterpart of PowerView's ACL functions and is central to [ACL-based abuses](https://www.thehacker.recipes/ad/movement/dacl) (granting oneself `DCSync`, `ForceChangePassword`, `WriteMembers`, generic rights, etc.).

## Common options

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

The authenticated principal is the positional `domain.local/username[:password]`. The two sides of an ACE are a **principal** (who the right is granted to) and a **target** (the object whose DACL is edited), each selectable by name, SID or DN:

* `-principal` / `-principal-sid` / `-principal-dn`: the trustee the ACE applies to.
* `-target` / `-target-sid` / `-target-dn`: the object whose DACL is read or modified.
* `-action`: `read`, `write`, `remove`, `backup` or `restore`. **Always `backup` before `write`/`remove`** so the original DACL can be restored.
* `-file`: file for `backup`/`restore`.
* `-ace-type`: `allowed` (default) or `denied`.
* `-rights`: `FullControl`, `ResetPassword`, `WriteMembers`, `DCSync` or `Custom`.
* `-rights-guid`: an explicit extended-right/attribute GUID (with `-rights Custom`).
* `-mask`: force the access mask (`readwrite`, `write`, `self`, `allext`, or `0xXXXXX`).
* `-inheritance`: mark the ACE inheritable (useful when the target is a container/OU).

```bash
# Read the DACL of a target object
dacledit.py -action read -target "target_user" -dc-ip "$DC_IP" "DOMAIN/user:password"

# Back up, then grant DCSync to a controlled principal on the domain object
dacledit.py -action backup -target-dn "DC=domain,DC=local" -dc-ip "$DC_IP" "DOMAIN/user:password"
dacledit.py -action write -rights DCSync -principal "controlled_user" -target-dn "DC=domain,DC=local" -dc-ip "$DC_IP" "DOMAIN/user:password"
```

> [!TIP]
> See [the DACL abuse section of The Hacker Recipes](https://www.thehacker.recipes/ad/movement/dacl) for what each right unlocks and how to chain it.
