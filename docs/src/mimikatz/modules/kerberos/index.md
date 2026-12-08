---
authors: ShutdownRepo
category: mimikatz
---

# kerberos

The `kerberos` module manipulates Kerberos tickets from the current session, without requiring LSASS access. It can [pass the ticket](https://www.thehacker.recipes/ad/movement/kerberos/ptt) (`ptt`), list and purge tickets, and forge [golden tickets](https://www.thehacker.recipes/ad/movement/kerberos/forged-tickets) (`golden`). For extracting existing tickets from memory, see the [`sekurlsa::tickets`](../sekurlsa/tickets.md) command instead.
