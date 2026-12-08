---
authors: ShutdownRepo
category: mimikatz
---

# crypto

The `crypto` module interacts with Windows [CryptoAPI](https://learn.microsoft.com/en-us/windows/win32/seccrypto/cryptography-portal) and the certificate stores: it can list and export certificates and keys (including those marked non-exportable), manipulate cryptographic providers, and patch the CryptoAPI to make protected keys exportable. It is commonly used to steal certificates for [AD CS](https://www.thehacker.recipes/ad/movement/adcs) and PKINIT abuses.
