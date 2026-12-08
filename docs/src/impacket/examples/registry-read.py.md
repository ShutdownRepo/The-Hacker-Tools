---
authors: ShutdownRepo
category: impacket
---

# registry-read.py

[registry-read.py](https://github.com/fortra/impacket/blob/master/examples/registry-read.py) parses an **offline** registry hive file and reads keys/values from it, without a live target.

## Usage

* positional `hive`: the hive file to open.
* sub-commands read a key/value by `-name`, optionally `-recursive`.

```bash
# Read a value from an offline hive
registry-read.py SYSTEM query -name 'ControlSet001\Control\Lsa\JD'
```
