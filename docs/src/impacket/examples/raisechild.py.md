---
authors: ShutdownRepo
category: impacket
---

# raiseChild.py

[raiseChild.py](https://github.com/fortra/impacket/blob/master/examples/raiseChild.py) automates child-to-parent-domain privilege escalation within a forest. From Domain Admin in a child domain, it abuses the intra-forest trust (SID history / extra-SIDs in a forged ticket) to obtain Enterprise Admin in the forest root.

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `domain/username[:password]` (child-domain Domain Admin).
* `-target-exec HOST`: PSEXEC a host once the attack finishes.
* `-w FILE`: write the resulting golden ticket to a ccache.
* `-targetRID RID`: the account to dump (default `500`).

```bash
# Escalate from child DA to forest EA
raiseChild.py 'CHILD.DOMAIN.LOCAL/administrator:password'
```

> [!TIP]
> See [trusts on The Hacker Recipes](https://www.thehacker.recipes/ad/movement/trusts).
