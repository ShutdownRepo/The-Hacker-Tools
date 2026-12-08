---
authors: ShutdownRepo
category: impacket
---

# getPac.py

[getPac.py](https://github.com/fortra/impacket/blob/master/examples/getPac.py) retrieves the [PAC](https://www.thehacker.recipes/ad/movement/kerberos) (Privilege Attribute Certificate) of a target user, using only normal authenticated-user credentials. It combines [MS-SFU] S4U2self with User-to-User Kerberos authentication to obtain and decode the target's PAC (group memberships, etc.).

## Usage

* positional `credentials`: `domain/username[:password]`, the valid credentials used to request the PAC.
* `-targetUser USER`: the user whose PAC to retrieve.

```bash
# Retrieve another user's PAC
getPac.py -targetUser 'victim' 'DOMAIN/user:password'
```
