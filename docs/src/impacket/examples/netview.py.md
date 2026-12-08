---
authors: ShutdownRepo
category: impacket
---

# netview.py

[netview.py](https://github.com/fortra/impacket/blob/master/examples/netview.py) tracks where users are logged on across a set of hosts, by repeatedly querying sessions and logged-on users. It is useful for [user hunting](https://www.thehacker.recipes/ad/recon/bloodhound) (finding where a target admin is active).

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `identity` (`[domain/]username[:password]`).
* `-target`/`-targets`: host or file of hosts to query (domain mode if omitted).
* `-user`/`-users`: filter output to specific users.
* `-noloop`, `-delay N`, `-max-connections N`: probing behaviour.

```bash
# Hunt a user across the domain
netview.py -user 'administrator' 'DOMAIN/user:password'
```
