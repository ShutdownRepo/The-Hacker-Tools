---
authors: ShutdownRepo
category: mimikatz
---

# citrix

`dpapi::citrix` decrypts Citrix-specific secrets protected with [DPAPI](https://www.thehacker.recipes/ad/movement/credentials/dumping/dpapi-protected-secrets) (e.g. credentials stored by Citrix Workspace/Receiver). Like the other `dpapi::` commands it needs the relevant masterkey (or the material to decrypt it).

* `/in`: the Citrix secret/blob to decrypt.
* `/masterkey`: the decrypted masterkey to use (or provide the usual masterkey-decryption material).

```
mimikatz # dpapi::citrix /in:<blob> /masterkey:<key>
```

> [!TIP]
> Decrypt the required masterkey first with [`dpapi::masterkey`](masterkey.md) / [`dpapi::masterkeys`](masterkeys.md).
