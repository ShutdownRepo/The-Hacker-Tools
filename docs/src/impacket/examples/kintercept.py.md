---
authors: ShutdownRepo
category: impacket
---

# kintercept.py

[kintercept.py](https://github.com/fortra/impacket/blob/master/examples/kintercept.py) is a TCP stream interceptor used to tamper with Kerberos exchanges in transit (e.g. to test S4U behaviours). It listens, forwards to a target server, and applies request/reply handlers to the Kerberos messages.

## Usage

* positional `server`: the real server to forward to (`--server-port`).
* `--listen-addr`/`--listen-port`: where to listen.
* `--request-handler` / `--reply-handler`: transformations to apply (e.g. `s4u2else:user`).

```bash
# Intercept and forward to a KDC
kintercept.py --listen-port 88 --server-port 88 dc01.domain.local
```
