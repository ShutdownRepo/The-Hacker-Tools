---
authors: ShutdownRepo
category: mimikatz
---

# driver

`privilege::driver` requests the load driver privilege (`SeLoadDriverPrivilege`).

> Required to load or unload a device driver.
>
> User Right: Load and unload device drivers.
>
> ([docs.microsoft.com](https://docs.microsoft.com/en-us/windows/win32/secauthz/privilege-constants))

```
mimikatz # privilege::driver
Privilege '10' OK
```
