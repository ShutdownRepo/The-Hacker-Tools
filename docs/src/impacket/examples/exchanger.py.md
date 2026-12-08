---
authors: ShutdownRepo
category: impacket
---

# exchanger.py

[exchanger.py](https://github.com/fortra/impacket/blob/master/examples/exchanger.py) abuses Microsoft Exchange services (via the RPC/MAPI interface) to enumerate and dump the Global Address List (GAL) and other address book tables, and to read objects by GUID.

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* sub-commands operate on address book tables: `nspi list-tables`, `nspi dump-tables -name 'Global Address List'`, `nspi guid-known`, `nspi dnt-lookup`, etc.
* `-lookup-type` (`MINIMAL`/`EXTENDED`/`FULL`/`GUIDS`): how many fields to request.
* `-rpc-hostname`, `-basic`, `-count`, `-output-file`, `-output-type` (`hex`/`base64`): transport and output options.

```bash
# Dump the Global Address List
exchanger.py 'DOMAIN/user:password@exchange' nspi dump-tables -name 'Global Address List'
```
