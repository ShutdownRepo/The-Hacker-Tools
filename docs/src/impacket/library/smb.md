---
authors: ShutdownRepo
category: impacket
---

# SMB

Impacket implements SMB across `impacket.smb` (SMB1), `impacket.smb3` (SMB2/3) and the high-level, version-agnostic wrapper `impacket.smbconnection.SMBConnection`. Most tooling uses `SMBConnection`, which negotiates the dialect and exposes a consistent API.

## Key class: `SMBConnection`

Typical operations:

* **connect & authenticate**: `SMBConnection(remoteName, remoteHost)` then `login(user, password, domain)`, `loginWithHash(...)` (pass-the-hash) or `kerberosLogin(...)` (pass-the-ticket/key).
* **shares & files**: `listShares()`, `connectTree(share)`, `listPath(share, path)`, `getFile(share, path, callback)`, `putFile(share, path, callback)`, `deleteFile(...)`, `createDirectory(...)`.
* **session info**: `getServerName()`, `getServerOS()`, `getServerDomain()`, `isSigningRequired()`.

The low-level `impacket.smb` / `impacket.smb3` modules expose the raw packet structures (used when a script needs to craft or inspect specific SMB messages, e.g. for relay or coercion).

```python
from impacket.smbconnection import SMBConnection

conn = SMBConnection("SERVER", "10.0.0.10")
conn.login("user", "password", "DOMAIN")          # or conn.loginWithHash / conn.kerberosLogin
for share in conn.listShares():
    print(share["shi1_netname"][:-1])
```

> [!TIP]
> `isSigningRequired()` is what relay tools check to decide whether an SMB target is relayable. The server side lives in `impacket.smbserver` (used by [smbserver.py](../examples/smbserver.py.md) and [ntlmrelayx.py](../examples/ntlmrelayx.py.md)).
