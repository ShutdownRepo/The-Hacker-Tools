---
authors: ShutdownRepo
category: impacket
---

# NTLM

`impacket.ntlm` implements the NTLM authentication protocol: the `NEGOTIATE`, `CHALLENGE` and `AUTHENTICATE` messages, NTLMv1/NTLMv2 response computation, session-key derivation and the MIC. It underpins every tool that authenticates with a password or NT hash (pass-the-hash) and the whole [NTLM relay](https://www.thehacker.recipes/ad/movement/ntlm/relay) machinery.

## Key pieces

* **message structures**: `NTLMAuthNegotiate`, `NTLMAuthChallenge`, `NTLMAuthChallengeResponse`.
* **response computation**: `computeResponseNTLMv2(...)`, `getNTLMSSPType1/Type3(...)`, and the negotiate **flags** (signing/sealing, MIC) that relay attacks manipulate (e.g. [CVE-2019-1040](https://www.thehacker.recipes/ad/movement/ntlm/relay) `--remove-mic`).
* **hashing helpers**: `compute_lmhash`, `compute_nthash` (derive the NT hash from a password — the basis of pass-the-hash).

```python
from impacket.ntlm import compute_nthash
import binascii
print(binascii.hexlify(compute_nthash("Password123")).decode())
```

> [!TIP]
> The relayable-or-not question comes down to the signing/channel-binding policy of the *target* protocol; [ntlmrelayx.py](../examples/ntlmrelayx.py.md) drives these NTLM structures to perform the relay and the MIC/sign-seal bypasses.
