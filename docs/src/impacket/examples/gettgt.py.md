---
authors: ShutdownRepo
category: impacket
---

# getTGT.py

[getTGT.py](https://github.com/fortra/impacket/blob/master/examples/getTGT.py) requests a Kerberos **TGT** from a password, NT hash or AES key and saves it as a ccache for [Pass-the-Ticket](https://www.thehacker.recipes/ad/movement/kerberos/ptt). It also supports PKINIT (certificate-based pre-authentication), which enables [UnPAC-the-hash](https://www.thehacker.recipes/ad/movement/kerberos/unpac-the-hash) and certificate-based auth ([shadow credentials](https://www.thehacker.recipes/ad/movement/kerberos/shadow-credentials), [ADCS](https://www.thehacker.recipes/ad/movement/adcs)).

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* positional `identity`: `[domain/]username[:password]`.
* `-cert-pfx FILE -pfx-pass PASS` (or `-cert-pem`/`-key-pem`): request the TGT via **PKINIT** using a client certificate.
* `-service SPN`: request a Service Ticket directly through an AS-REQ.
* `-key-exchange` (`dh`/`ecdh`/`rsa`), `-ca-cert`, `-no-verify-kdc`: PKINIT key-agreement and KDC validation options.

```bash
# Request a TGT with a password
getTGT.py -dc-ip "$DC_IP" 'DOMAIN/user:password'
```

```bash
# PKINIT with a PFX certificate (shadow credentials / ADCS)
getTGT.py -cert-pfx cert.pfx -pfx-pass '' 'DOMAIN/user'
```

> [!TIP]
> The ccache is used by setting `KRB5CCNAME`. See [Pass-the-Ticket](https://www.thehacker.recipes/ad/movement/kerberos/ptt).
