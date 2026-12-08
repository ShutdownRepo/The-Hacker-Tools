---
authors: ShutdownRepo
category: mimikatz
---

# decrypt

`kerberos::decrypt` decrypts the encrypted part of a Kerberos ticket, given the appropriate key. It is useful to inspect the contents of a ticket (including its [PAC](https://www.thehacker.recipes/ad/movement/kerberos)) when the signing/encryption key is known (e.g. the `krbtgt` key for a TGT, or a service account key for a Service Ticket).

* `/in`: the ticket to decrypt (`.kirbi`).
* `/key` (or `/rc4` / `/aes128` / `/aes256`): the key used to encrypt the ticket.

```
mimikatz # kerberos::decrypt /in:ticket.kirbi /rc4:<NThash>
```

> [!TIP]
> This is the Mimikatz counterpart of Impacket's [describeTicket.py](https://tools.thehacker.recipes/impacket/examples/describeticket.py) and Rubeus' `describe`.
