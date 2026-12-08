---
authors: ShutdownRepo
category: mimikatz
---

# djoin 🛠️

`misc::djoin` works with **offline domain join** blobs (the provisioning data produced by `djoin.exe /provision`, used by MS-ODJ / `NetProvisionComputerAccount`). It is experimental and undocumented upstream.

> [!TIP]
> Offline domain join provisioning data embeds a machine account and its password, which can be of interest when looting provisioning packages.
