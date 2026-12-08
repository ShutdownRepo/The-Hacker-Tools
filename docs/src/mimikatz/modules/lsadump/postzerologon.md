---
authors: ShutdownRepo
category: mimikatz
---

# postzerologon

`lsadump::postzerologon` is a procedure to update AD domain password and its local stored password remotely mimic `netdom resetpwd`. Experimental and best situation after reboot (cf. [ZeroLogon](https://www.thehacker.recipes/ad/movement/netlogon/zerologon)). It has the following command line arguments:

* `/target`: the target domain controller FQDN
* `/account`: the target domain controller's `sAMAccountName`.

> [!WARNING]
> Make sure you are aware of the consequences of changing the DC machine account password.

```
mimikatz # lsadump::postzerologon /target:192.168.0.10 /account:dc$
```
