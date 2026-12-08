---
authors: ShutdownRepo
category: mimikatz
---

# me

`service::me` registers and starts the **mimikatz service** on the local system (the embedded "mimikatz" service), which runs in the `NT AUTHORITY\SYSTEM` context. It is the mechanism used to execute Mimikatz commands as `SYSTEM` (for example when [installing the service remotely](https://tools.thehacker.recipes/impacket/examples/services.py)).

```
mimikatz # service::me
```

> [!WARNING]
> Registering and starting a service is a high-signal event (Windows event ID `7045`) and requires local administrator privileges.
