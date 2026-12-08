---
authors: ShutdownRepo
category: impacket
---

# Library

Beyond its [example scripts](../examples/index.md), Impacket is first and foremost a **library**: a set of Python classes implementing network protocols, which the examples (and many third-party tools such as [NetExec](https://www.netexec.wiki/), [Certipy](https://github.com/ly4k/Certipy), [Coercer](https://github.com/p0dalirius/Coercer), BloodyAD, and others) build upon.

This section gives an overview of the protocol modules most relevant to offensive tooling:

* [SMB](smb.md) — `impacket.smb` / `impacket.smb3` / `impacket.smbconnection`
* [LDAP](ldap.md) — `impacket.ldap`
* [MSRPC](msrpc.md) — `impacket.dcerpc.v5`
* [NTLM](ntlm.md) — `impacket.ntlm`
* [Kerberos](kerberos.md) — `impacket.krb5`

> [!TIP]
> These pages are a map, not a full API reference. For the authoritative API, read the source in [`fortra/impacket`](https://github.com/fortra/impacket/tree/master/impacket) and the `tests/` directory, which doubles as usage examples.
