---
authors: ShutdownRepo
category: impacket
---

# rdp_check.py

[rdp_check.py](https://github.com/fortra/impacket/blob/master/examples/rdp_check.py) checks whether an account is valid on a target by driving the RDP (CredSSP/NLA) authentication, without opening a graphical session. Useful to validate credentials against RDP specifically.

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `[[domain/]username[:password]@]target`.
* `-6`/`--ipv6`: test over IPv6.

```bash
# Validate credentials over RDP
rdp_check.py 'DOMAIN/user:password@target'
```
