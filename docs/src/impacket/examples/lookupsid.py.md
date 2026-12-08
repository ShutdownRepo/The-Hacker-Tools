---
authors: ShutdownRepo
category: impacket
---

# lookupsid.py

[lookupsid.py](https://github.com/fortra/impacket/blob/master/examples/lookupsid.py) performs RID cycling over MS-LSAT to enumerate domain (and local) users and groups from their SIDs. It is a classic way to enumerate accounts, including with a NULL session where allowed.

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `[[domain/]username[:password]@]target` then `maxRid` (default 4000).
* `-domain-sids`: enumerate domain SIDs (forwards to the DC).
* `-target-ip`, `-port` (`139`/`445`).

```bash
# Enumerate accounts via RID cycling
lookupsid.py 'DOMAIN/user:password@dc01'
```

```bash
# NULL session
lookupsid.py -no-pass 'guest@target'
```
