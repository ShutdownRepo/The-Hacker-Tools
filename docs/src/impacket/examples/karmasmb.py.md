---
authors: ShutdownRepo
category: impacket
---

# karmaSMB.py

[karmaSMB.py](https://github.com/fortra/impacket/blob/master/examples/karmaSMB.py) is a malicious SMB server that answers **every** file request with attacker-chosen content (optionally mapping file extensions to different payloads via a config file). Useful in poisoning/coercion scenarios where a victim is lured into opening a file from the attacker's share.

## Usage

* positional `fileName`: the content served for file requests.
* `-config FILE`: map extensions to specific files.
* `-smb2support`: enable SMB2.

```bash
# Serve a single file for all requests
karmaSMB.py payload.txt
```
