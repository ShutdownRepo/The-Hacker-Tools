---
authors: ShutdownRepo
category: impacket
---

# MSRPC

Impacket's DCE/RPC (MSRPC) support lives under `impacket.dcerpc.v5`. The transport layer (`transport`, `rpcrt`, `epm`, `rpch`) carries calls over different bindings (`ncacn_np` over SMB named pipes, `ncacn_ip_tcp`, `ncacn_http`), and a large set of modules implement specific interfaces by their `[MS-*]` specification.

## Notable interface modules

* **execution / services**: `scmr` (MS-SCMR, [services.py](../examples/services.py.md)/[psexec.py](../examples/psexec.py.md)), `tsch` (MS-TSCH, [atexec.py](../examples/atexec.py.md)).
* **accounts / directory**: `samr` (MS-SAMR), `lsad`/`lsat` (MS-LSAD/LSAT, [lookupsid.py](../examples/lookupsid.py.md)), `drsuapi` (MS-DRSR, DCSync in [secretsdump.py](../examples/secretsdump.py.md)), `nrpc` (MS-NRPC/NetLogon, Zerologon).
* **coercion surfaces**: `rprn`/`par` (MS-RPRN/MS-PAR, PrinterBug), `efsr` (MS-EFSR, PetitPotam), `fsrvp`, `dssp`.
* **certificates / other**: `icpr` (MS-ICPR, AD CS), `even`/`even6` (event logs), `rrp` (remote registry, [reg.py](../examples/reg.py.md)), `epm` (endpoint mapper, [rpcdump.py](../examples/rpcdump.py.md)).

```python
from impacket.dcerpc.v5 import transport, scmr

binding = r'ncacn_np:10.0.0.10[\pipe\svcctl]'
rpc = transport.DCERPCTransportFactory(binding)
rpc.set_credentials("user", "password", "DOMAIN")
dce = rpc.get_dce_rpc(); dce.connect(); dce.bind(scmr.MSRPC_UUID_SCMR)
```

> [!TIP]
> [rpcdump.py](../examples/rpcdump.py.md) and [rpcmap.py](../examples/rpcmap.py.md) enumerate which of these interfaces a target exposes — useful to spot coercion/relay surfaces.
