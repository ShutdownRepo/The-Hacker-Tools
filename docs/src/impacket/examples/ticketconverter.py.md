---
authors: ShutdownRepo
category: impacket
---

# ticketConverter.py

[ticketConverter.py](https://github.com/fortra/impacket/blob/master/examples/ticketConverter.py) converts Kerberos tickets between the Windows **kirbi** (KRB-CRED) format used by Rubeus/Mimikatz and the Unix **ccache** format used by Impacket (and vice-versa).

## Usage

* positional `input_file` `output_file`: the conversion is inferred from the input format.
* `-b`/`--base64`: decode a base64-encoded input ticket (with unwrap support).

```bash
# kirbi -> ccache
ticketConverter.py ticket.kirbi ticket.ccache
```

```bash
# ccache -> kirbi
ticketConverter.py ticket.ccache ticket.kirbi
```

> [!TIP]
> Pairs with [Pass-the-Ticket](https://www.thehacker.recipes/ad/movement/kerberos/ptt) when moving tickets between Windows and Unix tooling.
