---
authors: ShutdownRepo
category: mimikatz
---

# ngc 🛠️

The `ngc` (Next Generation Cryptography) module targets [Windows Hello / NGC](https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/) credentials, the PIN or biometric-protected keys used by Windows Hello for Business. It is marked *kiwi use only* (experimental) upstream.

Available commands:

* `ngc::enum`: enumerate the NGC credential containers present on the system.
* `ngc::logondata`: display NGC logon data.
* `ngc::pin`: attempt to decrypt a PIN protector.
* `ngc::decrypt`: attempt to decrypt NGC-protected material.
* `ngc::sign`: attempt to sign with an NGC key.

> [!WARNING]
> This module is experimental and undocumented upstream; command behaviour and syntax may change.
