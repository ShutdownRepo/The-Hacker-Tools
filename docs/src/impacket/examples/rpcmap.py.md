---
authors: ShutdownRepo
category: impacket
---

# rpcmap.py

[rpcmap.py](https://github.com/fortra/impacket/blob/master/examples/rpcmap.py) probes a specific MSRPC string binding to discover which interfaces (UUIDs) are listening, optionally brute-forcing UUIDs, versions and opnums. It complements [rpcdump.py](rpcdump.py.md) for endpoints not registered in the mapper.

## Usage

* positional `stringbinding`: e.g. `ncacn_ip_tcp:192.168.0.1[135]`.
* `-brute-uuids`, `-brute-opnums`, `-brute-versions`, `-uuid UUID`: enumeration controls.
* `-auth-rpc`/`-auth-transport` (+ `-hashes-*`): credentials for the RPC/transport layers.

```bash
# Map interfaces on an RPC endpoint
rpcmap.py 'ncacn_ip_tcp:10.0.0.10[135]'
```
