---
authors: ShutdownRepo
category: impacket
---

# mqtt_check.py

[mqtt_check.py](https://github.com/fortra/impacket/blob/master/examples/mqtt_check.py) tests MQTT broker credentials (a login check for the MQTT protocol).

## Usage

* positional `[[domain/]username[:password]@]target`.
* `-port N` (default `1883`), `-ssl`, `-client-id ID`.

```bash
# Test MQTT credentials
mqtt_check.py 'user:password@broker'
```
