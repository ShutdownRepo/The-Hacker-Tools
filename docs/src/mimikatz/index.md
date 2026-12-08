---
authors: ShutdownRepo
category: mimikatz
---

# Mimikatz 🥝

[Mimikatz](https://github.com/gentilkiwi/mimikatz) is a tool, written by Benjamin Delpy ([@gentilkiwi](https://twitter.com/gentilkiwi)), that is best known for extracting plaintext passwords, hashes, PIN codes and Kerberos tickets from memory, but does much more: it can perform pass-the-hash, pass-the-ticket, build golden/silver tickets, play with certificates and DPAPI, manipulate tokens and services, and so on. This section documents Mimikatz [module by module](modules/index.md) (see the sidebar).

Most credential-related techniques are covered in depth in [The Hacker Recipes](https://www.thehacker.recipes). Mimikatz is pre-installed in [Exegol](https://exegol.rtfd.io).

> [!TIP]
> Commands are invoked as `module::command` (e.g. `sekurlsa::logonpasswords`). Many require elevated (`SYSTEM` or debug) privileges — see [`privilege::debug`](modules/privilege/debug.md) and [`token::elevate`](modules/token/elevate.md).
