---
authors: ShutdownRepo
category: impacket
---

# Kerberos

Impacket's Kerberos implementation lives under `impacket.krb5`. It covers the protocol (`kerberosv5`), ASN.1 structures (`asn1`), crypto (`crypto`), the **ccache** format (`ccache`), **keytab** parsing (`keytab`), the **PAC** (`pac`), GSSAPI (`gssapi`) and password change (`kpasswd`). It is the basis of all the Kerberos abuse tools.

## Key pieces

* **ticket requests**: `getKerberosTGT(...)` and `getKerberosTGS(...)` in `kerberosv5` ([getTGT.py](../examples/gettgt.py.md), [getST.py](../examples/getst.py.md)), including S4U2self/S4U2proxy for delegation abuses.
* **ccache / keytab**: `ccache.CCache` reads/writes the Unix credential cache (`KRB5CCNAME`); `keytab.Keytab` parses keytabs. Conversion to/from Windows **kirbi** is done by [ticketConverter.py](../examples/ticketconverter.py.md).
* **PAC**: `pac` builds and parses the Privilege Attribute Certificate — the structure forged by [ticketer.py](../examples/ticketer.py.md) (golden/silver/sapphire) and inspected by [describeTicket.py](../examples/describeticket.py.md).
* **crypto**: `crypto` provides the RC4/AES key derivation used across pass-the-key, overpass-the-hash and ticket forging.

```python
from impacket.krb5.ccache import CCache
cc = CCache.loadFile("/tmp/ticket.ccache")
cc.prettyPrint()
```

> [!TIP]
> Most Kerberos tooling consumes/produces ccache files via `KRB5CCNAME`. See [Pass-the-Ticket](https://www.thehacker.recipes/ad/movement/kerberos/ptt) and [forged tickets](https://www.thehacker.recipes/ad/movement/kerberos/forged-tickets).
