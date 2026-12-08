---
authors: ShutdownRepo
category: impacket
---

# getArch.py

[getArch.py](https://github.com/fortra/impacket/blob/master/examples/getArch.py) remotely determines a target's OS architecture (32- vs 64-bit) by abusing a quirk of the MSRPC mapper, **without authentication**. Useful for quick, unauthenticated fingerprinting.

## Usage

* `-target HOST` or `-targets FILE`: single target / file of targets.
* `-timeout N`: socket timeout (default 2s).

```bash
# Get the architecture of a host
getArch.py -target 10.0.0.10
```

```bash
# From a target list
getArch.py -targets hosts.txt
```
