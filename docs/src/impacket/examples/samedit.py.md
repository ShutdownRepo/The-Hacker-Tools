---
authors: ShutdownRepo
category: impacket
---

# samedit.py

[samedit.py](https://github.com/fortra/impacket/blob/master/examples/samedit.py) edits a local user's password **in place inside an offline SAM hive file**. Given a SAM hive (and the bootkey, or the SYSTEM hive to derive it from), it re-encrypts a chosen account's stored password, which is useful for offline manipulation of a dumped or mounted registry.

## Specificities

This is a fully offline tool: it takes no network/authentication arguments.

* positional `user`: the account whose password to replace.
* positional `sam`: the SAM hive file to edit.
* `-password`: the new cleartext password to set.
* `-system`: the SYSTEM hive file holding the bootkey.
* `-bootkey`: the bootkey directly (alternative to `-system`).

```bash
# Set a new password on a local account inside an offline SAM hive
samedit.py Administrator ./SAM -password "NewPassword" -system ./SYSTEM
```

> [!TIP]
> To obtain the hives, dump them from a live target with [secretsdump.py](secretsdump.py.md)/[reg.py](reg.py.md), or read them from a mounted/backup image.
