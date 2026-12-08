---
authors: ShutdownRepo
category: mimikatz
---

# masterkeys

`dpapi::masterkeys` is the bulk variant of [`dpapi::masterkey`](masterkey.md): it describes and unprotects **several** DPAPI masterkeys at once (e.g. every masterkey found in a user's `Protect` directory), rather than a single file. It accepts the same decryption material as `dpapi::masterkey`.

* `/in`: a path or directory of masterkey files to process.
* `/sid`, `/password` / `/hash`, `/pvk`, `/system`: the decryption material (user SID + password or SHA1 hash, the domain backup private key, or the `DPAPI_SYSTEM` LSA secret).
* `/rpc`: remotely decrypt through the domain controller ([MS-BKRP](https://www.thehacker.recipes/ad/movement/credentials/dumping/dpapi-protected-secrets)).

```
mimikatz # dpapi::masterkeys /in:"%appdata%\Microsoft\Protect\S-1-5-21-..." /rpc
```

> [!TIP]
> Decrypting masterkeys in bulk is convenient when looting a user profile offline. See [DPAPI on The Hacker Recipes](https://www.thehacker.recipes/ad/movement/credentials/dumping/dpapi-protected-secrets).
