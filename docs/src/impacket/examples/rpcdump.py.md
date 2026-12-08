---
authors: ShutdownRepo
category: impacket
---

# rpcdump.py

[rpcdump.py](https://github.com/fortra/impacket/blob/master/examples/rpcdump.py) dumps a target's registered MSRPC endpoints from the Endpoint Mapper (MS-RPCE, port 135). The output reveals which RPC interfaces are reachable, which helps spot coercion surfaces (MS-RPRN/PrinterBug, MS-EFSR/PetitPotam, etc.).

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `[[domain/]username[:password]@]target`.
* `-target-ip`, `-port` (`135`/`139`/`443`/`445`/`593`).

```bash
# Enumerate RPC endpoints
rpcdump.py 'DOMAIN/user:password@target'
```

```bash
# Look for the print spooler / EFSR interfaces
rpcdump.py @target | grep -iE 'MS-RPRN|MS-EFSR|MS-PAR'
```
