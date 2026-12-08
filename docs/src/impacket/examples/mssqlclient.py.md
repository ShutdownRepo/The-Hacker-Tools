---
authors: ShutdownRepo
category: impacket
---

# mssqlclient.py

[mssqlclient.py](https://github.com/fortra/impacket/blob/master/examples/mssqlclient.py) is an interactive MSSQL (TDS) client. Beyond running queries, its SQL shell exposes offensive helpers (`enable_xp_cmdshell`, `xp_dirtree` for [NTLM coercion/relay](https://www.thehacker.recipes/ad/movement/ntlm/relay), `exec_as_login`/`exec_as_user` for [impersonation](https://www.thehacker.recipes/infra/mssql), linked-server traversal, etc.).

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `[[domain/]username[:password]@]target`.
* `-windows-auth`: use Windows (NTLM) authentication instead of SQL auth.
* `-db NAME`, `-port` (default `1433`), `-named-pipe`: database, port, named-pipe transport.
* `-command` / `-file`: run queries non-interactively.
* `-auth-smb`/`-hashes-smb`: separate SMB credentials for the named-pipe transport.

```bash
# Connect with Windows auth
mssqlclient.py -windows-auth 'DOMAIN/user:password@sql01'
```

```bash
# Pass-the-hash with Windows auth
mssqlclient.py -windows-auth -hashes ':NThash' 'DOMAIN/user@sql01'
```

> [!TIP]
> See [MSSQL on The Hacker Recipes](https://www.thehacker.recipes/infra/mssql).
