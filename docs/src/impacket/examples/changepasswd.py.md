---
authors: ShutdownRepo
category: impacket
---

# changepasswd.py

[changepasswd.py](https://github.com/fortra/impacket/blob/master/examples/changepasswd.py) changes, resets or sets the password of a target account. It supersedes the old `smbpasswd.py` and supports several protocols (SMB/SAMR, Kerberos (kpasswd), RPC-over-TCP and LDAP(S)), which makes it usable both to rotate one's own password and to reset another account's password when holding the right privileges.

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

The target account is passed as the positional argument `[domain/]username[:password]@target` (the `target` being the domain controller or the host to talk to). The following options drive the password change itself:

* `-newpass NEWPASS`: the new password to set (prompted for if omitted).
* `-altuser USER` / `-altpass PASS`: alternate credentials to perform the change with (e.g. an account that holds the `User-Force-Change-Password` right over the target). These enable the password **reset** scenario, as opposed to a user changing their own password.
* `-reset`: force the reset (set) workflow rather than the change workflow. A reset does not require knowing the current password but requires privileges over the target.
* `-protocol`: the protocol to use, one of `smb-samr`, `kpasswd`, `rpc-samr`, `ldap`. Different protocols have different requirements and are useful to bypass restrictions (e.g. `kpasswd` works when SAMR is filtered).
* `-newhashes LMHASH:NTHASH`: set the password from NTLM hashes instead of a cleartext value, over SAMR (effectively setting the NT hash directly).

```bash
# Change one's own password (knowing the current one), over SMB/SAMR
changepasswd.py "DOMAIN/user:OldPassword"@"DC_HOST" -newpass "NewPassword"

# Reset another user's password with an account holding the right over them
changepasswd.py "DOMAIN/target_user"@"DC_HOST" -reset -altuser "DOMAIN/operator" -altpass "OperatorPassword" -newpass "NewPassword"

# Change a password through Kerberos' kpasswd (useful when SAMR is filtered)
changepasswd.py "DOMAIN/user"@"DC_HOST" -protocol kpasswd -newpass "NewPassword"
```

> [!TIP]
> Setting a known password (or NT hash) on an account one controls the DACL of is a common step in [ACL-based lateral movement and privilege escalation](https://www.thehacker.recipes/ad/movement/dacl/forcechangepassword).
