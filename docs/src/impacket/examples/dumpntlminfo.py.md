---
authors: ShutdownRepo
category: impacket
---

# DumpNTLMInfo.py

[DumpNTLMInfo.py](https://github.com/fortra/impacket/blob/master/examples/DumpNTLMInfo.py) performs an unauthenticated NTLM authentication handshake against a target and parses the server's NTLM challenge (`CHALLENGE_MESSAGE`). This leaks useful host information without credentials: NetBIOS and DNS computer/domain names, the FQDN, the OS build/version and the target's time.

## Specificities

The target is the positional `<targetName or address>` (no credentials needed).

* `-target-ip`: target IP, overriding name resolution.
* `-port`: destination port.
* `-protocol`: `SMB` (default) or `RPC` (port 135).

```bash
# Fingerprint a host over SMB
DumpNTLMInfo.py target.domain.local

# Same, over RPC (port 135)
DumpNTLMInfo.py -protocol RPC target.domain.local
```

> [!TIP]
> Equivalent information is what tools like NetExec's SMB module print in their banner; this is a focused, dependency-light way to grab it.
