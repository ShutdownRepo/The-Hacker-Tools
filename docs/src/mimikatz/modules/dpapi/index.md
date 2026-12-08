---
authors: ShutdownRepo
category: mimikatz
---

# 🛠️ dpapi

The `dpapi` module decrypts secrets protected by the Windows [Data Protection API (DPAPI)](https://www.thehacker.recipes/ad/movement/credentials/dumping/dpapi-protected-secrets): Credential and Vault files, masterkeys, browser/RDP/Wi-Fi/SSH secrets, and more. Masterkeys can be decrypted locally (with the user's password/hash) or remotely via the domain controller ([MS-BKRP](https://www.thehacker.recipes/ad/movement/credentials/dumping/dpapi-protected-secrets)).

Benjamin has published an [Excel spreadsheet](https://onedrive.live.com/view.aspx?resid=A352EBC5934F0254!3104\&ithint=file%2cxlsx\&authkey=!ACGFg7R-U5xkTh4) with Windows file paths for the corresponding DPAPI section.
