---
authors: ShutdownRepo
category: mimikatz
---

# list

`service::list` lists the services registered on the local system, similar to `sc query` / `services.msc`.

```
mimikatz # service::list
```

> [!TIP]
> To manipulate services remotely, Impacket's [services.py](https://tools.thehacker.recipes/impacket/examples/services.py) is usually more convenient.
