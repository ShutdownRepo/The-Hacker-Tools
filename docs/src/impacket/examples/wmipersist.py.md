---
authors: ShutdownRepo
category: impacket
---

# wmipersist.py

[wmipersist.py](https://github.com/fortra/impacket/blob/master/examples/wmipersist.py) creates (or removes) a WMI **permanent event subscription** (an Event Filter, an Event Consumer and a binding between them) to persistently execute a VBS payload when a WQL filter matches or on a timer. This is a classic fileless [persistence](https://www.thehacker.recipes/ad/persistence) technique.

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* sub-commands `install` / `remove`.
* `-name NAME`: the event name.
* `-vbs FILE`: the VBS script to run.
* `-filter WQL` or `-timer MS`: the trigger (WQL event filter, or a timer in milliseconds).

```bash
# Install a timer-based WMI persistence
wmipersist.py 'DOMAIN/administrator:password@target' install -name 'Updater' -vbs payload.vbs -timer 60000
```

```bash
# Remove it
wmipersist.py 'DOMAIN/administrator:password@target' remove -name 'Updater'
```
