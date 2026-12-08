---
authors: ShutdownRepo
category: impacket
---

# net.py

[net.py](https://github.com/fortra/impacket/blob/master/examples/net.py) is a SAMR RPC client that mimics parts of the Windows `net` command remotely: it can enumerate and manage domain/computer **users**, **computers** and **group memberships** over MS-SAMR, without a shell on the target.

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

The target is the positional `[[domain/]username[:password]@]<targetName or address>`, followed by a sub-command (`user`, `computer`, `group`, `localgroup`) and its options:

* `user` / `computer`: `-name` (show one), `-create`/`-remove`, `-newPasswd`, `-enable`/`-disable`.
* `group` / `localgroup`: `-name`, `-join`/`-unjoin` to add/remove a member.
* `-target-ip`, `-port` (`139`/`445`): connection options.

```bash
# Enumerate domain users
net.py "DOMAIN/user:password@DC_HOST" user

# Add a user to a group (requires the right privileges)
net.py "DOMAIN/user:password@DC_HOST" group -name "Some Group" -join "someuser"
```

> [!TIP]
> To create or manage **computer** accounts specifically (e.g. for RBCD), [addcomputer.py](addcomputer.py.md) is usually more convenient.
