---
authors: ShutdownRepo
category: mimikatz
---

# lsadump

The `lsadump` module extracts secrets from the Local Security Authority (LSA), both locally and remotely. It implements [DCSync](https://www.thehacker.recipes/ad/movement/credentials/dumping/dcsync) (`dcsync`), SAM/LSA secrets extraction (`sam`, `secrets`), domain backup key retrieval (`backupkeys`), trust key dumping (`trust`), and attacks such as [Zerologon](https://www.thehacker.recipes/ad/movement/netlogon/zerologon) (`zerologon`) and DCShadow (`dcshadow`).
