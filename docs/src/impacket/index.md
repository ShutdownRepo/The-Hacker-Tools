---
authors: ShutdownRepo, adamcysec
category: impacket
---

# Impacket

[Impacket](https://github.com/fortra/impacket) is a collection of Python classes for working with network protocols. It provides low-level, programmatic access to packets and, for several protocols (SMB1-3, MSRPC, Kerberos, LDAP, TDS/MSSQL, etc.), to the protocol implementation itself. On top of this library ships a large set of **example scripts** that are, in practice, some of the most widely used tools in Active Directory and Windows network attacks.

Impacket is maintained by [Fortra](https://github.com/fortra/impacket) (formerly SecureAuth). It is pre-installed in [Exegol](https://docs.exegol.com).

> [!TIP]
> This section documents the **example scripts** (see the sidebar), each on its own page, and gives an overview of the **library** modules. The script pages are verified against the current `fortra/impacket` master branch.

## Setup

* **Requirements:** a Python 3 interpreter (Impacket targets modern Python 3; Python 2 is no longer supported) and the third-party packages listed in the project's [requirements](https://github.com/fortra/impacket/blob/master/requirements.txt).
* **From PyPI:**

```bash
python3 -m pip install impacket
# or, isolated:
pipx install impacket
```

* **From source (latest):**

```bash
git clone https://github.com/fortra/impacket
python3 -m pip install ./impacket
```

* **Docker:**

```bash
docker build -t "impacket:latest" .
docker run -it --rm "impacket:latest"
```

## Example scripts

The example scripts cover remote code execution ([psexec](examples/psexec.py.md), [smbexec](examples/smbexec.py.md), [atexec](examples/atexec.py.md), [wmiexec](examples/wmiexec.py.md), [dcomexec](examples/dcomexec.py.md)), credential dumping ([secretsdump](examples/secretsdump.py.md), [regsecrets](examples/regsecrets.py.md), [dpapidump](examples/dpapidump.py.md)), Kerberos ([getTGT](examples/gettgt.py.md), [getST](examples/getst.py.md), [ticketer](examples/ticketer.py.md), [GetUserSPNs](examples/getuserspns.py.md), [GetNPUsers](examples/getnpusers.py.md)), NTLM relaying ([ntlmrelayx](examples/ntlmrelayx.py.md)), AD object manipulation ([dacledit](examples/dacledit.py.md), [owneredit](examples/owneredit.py.md), [rbcd](examples/rbcd.py.md), [addcomputer](examples/addcomputer.py.md)) and much more. Browse them in the sidebar.

## Resources

* [Impacket on GitHub (Fortra)](https://github.com/fortra/impacket)
* [Impacket documentation](https://github.com/fortra/impacket/tree/master/docs)
