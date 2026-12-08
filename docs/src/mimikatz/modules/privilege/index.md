---
authors: ShutdownRepo
category: mimikatz
---

# privilege

The `privilege` module enables (or manipulates) the privileges of the current Mimikatz process token. The most frequently used command is [`privilege::debug`](debug.md), which enables `SeDebugPrivilege` — a prerequisite for most memory-reading operations such as [`sekurlsa`](../sekurlsa/index.md).
