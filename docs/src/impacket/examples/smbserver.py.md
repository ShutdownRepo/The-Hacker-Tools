---
authors: ShutdownRepo
category: impacket
---

# smbserver.py

[smbserver.py](https://github.com/fortra/impacket/blob/master/examples/smbserver.py) launches a minimal SMB server exposing a share. It is a staple for file transfer to/from Windows hosts and for **capturing/relaying NTLM authentications** (e.g. catching coerced hashes). It can require authentication and, notably, can authenticate arbitrary clients with signing using a machine account (NetLogon/Kerberos).

## Usage

* positional `shareName` `sharePath`.
* `-smb2support`: enable SMB2 (needed by modern Windows).
* `-username`/`-password`: require authentication; `-readonly`: read-only share.
* `-computeraccountname`/`-computeraccounthash` (+ domain): authenticate arbitrary clients **with signing** via a machine account.
* `-ip`, `-port` (default `445`), `-6`, `-outputfile`, `-disablentlm`/`-disablekerberos`.

```bash
# Expose a share for file transfer (SMB2)
smbserver.py -smb2support share /tmp/share
```

```bash
# Capture NTLM authentications
smbserver.py -smb2support share /tmp
```

> [!TIP]
> Binding 445 usually needs root. For relaying rather than capturing, see [ntlmrelayx.py](ntlmrelayx.py.md).
