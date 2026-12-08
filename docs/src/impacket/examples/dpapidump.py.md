---
authors: ShutdownRepo
category: impacket
---

# dpapidump.py

[dpapidump.py](https://github.com/fortra/impacket/blob/master/examples/dpapidump.py) remotely extracts SYSTEM [DPAPI](https://www.thehacker.recipes/ad/movement/credentials/dumping/dpapi-protected-secrets) credentials and SCCM client secrets from a target, over DCOM. It automates retrieval of the SYSTEM DPAPI user key (via an LSA secrets dump, unless one is supplied) and then decrypts the relevant blobs.

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

The target is the positional `[[domain/]username[:password]@]<targetName or address>`.

* `-creds`: extract SYSTEM DPAPI credentials.
* `-sccm`: extract SCCM client secrets (network access account, task sequences, collection variables).
* `-userkey`: provide the `dpapi_userkey` for SYSTEM (e.g. previously obtained from [secretsdump.py](secretsdump.py.md)) to skip the LSA secrets dump.
* `-bootkey`: supply the SYSTEM hive bootkey.
* `-com-version`, `-rpc-auth-level`, `-throttle`, `-keytab`, `-target-ip`: DCOM/RPC tuning and target options.

```bash
# Dump both SYSTEM DPAPI creds and SCCM secrets
dpapidump.py "DOMAIN/administrator:password@target"

# SCCM secrets only, reusing a known SYSTEM dpapi_userkey
dpapidump.py -sccm -userkey "0x..." "DOMAIN/administrator:password@target"
```

> [!TIP]
> Local admin rights on the target are required. For the broader SCCM attack surface, see [SCCM / MECM on The Hacker Recipes](https://www.thehacker.recipes/ad/movement/sccm-mecm).
