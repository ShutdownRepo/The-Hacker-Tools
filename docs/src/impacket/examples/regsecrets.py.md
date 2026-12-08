---
authors: ShutdownRepo
category: impacket
---

# regsecrets.py

[regsecrets.py](https://github.com/fortra/impacket/blob/master/examples/regsecrets.py) dumps local secrets (SAM hashes, LSA secrets, cached domain credentials) from a remote machine **without dropping any agent**. Where [secretsdump.py](secretsdump.py.md) saves the registry hives remotely and parses them, `regsecrets.py` reads the data straight from the remote registry over MS-RRP, which is stealthier (no files written to the target).

## Common options

<!--@include: ./_auth-options.md-->

## Specificities

The target is the positional `[[domain/]username[:password]@]<targetName or address>`.

* `-sam` / `-nosam`, `-nocache`, `-nolsa`: select or exclude the SAM, MSCache and LSA secret sources.
* `-system`, `-bootkey`: supply a SYSTEM hive or bootkey instead of reading it live.
* `-history`: also dump password history and LSA secrets' previous values.
* `-outputfile`: base filename for the `.sam`, `.secrets` and `.cached` outputs.
* `-throttle`: seconds to wait between operations (to stay under detection thresholds).
* `-target-ip`, `-keytab`: target IP override and keytab for Kerberos.

```bash
# Dump all local secrets from the registry, no files written to the target
regsecrets.py "DOMAIN/administrator:password@target"

# Pass-the-hash, SAM only
regsecrets.py -nolsa -nocache -hashes "LMhash:NThash" "DOMAIN/administrator@target"
```

> [!TIP]
> Local admin rights on the target are required. For the registry-hive-saving approach (and NTDS/DCSync), see [secretsdump.py](secretsdump.py.md).
