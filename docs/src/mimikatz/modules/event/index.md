---
authors: ShutdownRepo
category: mimikatz
---

# event

The `event` module interacts with the Windows event log service. It can clear the logs (`clear`) and, more notably, patch the running service in memory to silently stop logging new events (`drop`), which is an anti-forensics / log-evasion technique.
