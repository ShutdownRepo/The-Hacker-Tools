---
authors: ShutdownRepo
category: impacket
---

# describeTicket.py

[describeTicket.py](https://github.com/fortra/impacket/blob/master/examples/describeTicket.py) parses a Kerberos ticket (`.ccache` or `.kirbi`), and, when a key is provided, decrypts its encrypted part and parses the embedded [PAC](https://www.thehacker.recipes/ad/movement/kerberos). It is the Impacket equivalent of Rubeus' `describe` and is handy to inspect [forged tickets](https://www.thehacker.recipes/ad/movement/kerberos/forged-tickets) or validate a golden/silver ticket.

## Specificities

This is an offline parser; it takes no network arguments.

* positional `ticket`: path to the ticket file.
* `-u`/`--user`, `-d`/`--domain`, `-s`/`--salt`: service account context used for key calculation.
* `-p`/`--password`, `-hp`/`--hex-password`: the service account's cleartext/hex password.
* `--rc4` (NT hash), `--aes` (AES128/256 key): long-term keys used to decrypt the enc-part.
* `--asrep-key`: AS-REP key, to decrypt PAC_CREDENTIAL_INFO (useful for PKINIT/UnPAC-the-hash).

```bash
# Describe a ticket without decrypting (structure only)
describeTicket.py ticket.ccache

# Decrypt and parse the PAC using the service account's NT hash (e.g. krbtgt for a TGT)
describeTicket.py ticket.ccache --rc4 "<NThash>"
```
