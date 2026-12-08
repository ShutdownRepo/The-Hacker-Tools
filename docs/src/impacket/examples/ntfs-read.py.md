---
authors: ShutdownRepo
category: impacket
---

# ntfs-read.py

[ntfs-read.py](https://github.com/fortra/impacket/blob/master/examples/ntfs-read.py) is a read-only NTFS explorer that reads files directly from a volume, bypassing file locks and most file-system ACLs. It is the classic way to grab locked files such as `SAM`, `SYSTEM` or `NTDS.dit` from a mounted disk/snapshot.

## Usage

* positional `volume`: e.g. `\\.\C:` (Windows) or `/dev/sdX` (Linux).
* `-extract PATH`: extract a file by its NTFS path (e.g. `\windows\system32\config\sam`).

```bash
# Extract the SAM hive from a volume
ntfs-read.py -extract 'windows/system32/config/SAM' \\.\C:
```
