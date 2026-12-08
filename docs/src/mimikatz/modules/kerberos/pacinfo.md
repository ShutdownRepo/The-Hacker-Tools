---
authors: ShutdownRepo
category: mimikatz
---

# pacinfo

`kerberos::pacinfo` parses a PAC ([Privilege Attribute Certificate](https://www.thehacker.recipes/ad/movement/kerberos)) file and displays information about it (the structures it contains, such as `PAC_LOGON_INFO` with the user's RID and group memberships).

* `/in`: the PAC file to parse.

```
mimikatz # kerberos::pacinfo /in:pac.data
```
