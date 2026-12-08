---
authors: ShutdownRepo
category: impacket
---

# samrdump.py

[samrdump.py](https://github.com/fortra/impacket/blob/master/examples/samrdump.py) enumerates users (and account details) over MS-SAMR. It is a quick domain/host user listing, usable with a NULL/low-privilege session where allowed.

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `[[domain/]username[:password]@]target`.
* `-csv`: CSV output.
* `-target-ip`, `-port` (`139`/`445`).

```bash
# List users over SAMR
samrdump.py 'DOMAIN/user:password@target'
```
