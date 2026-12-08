---
authors: ShutdownRepo
category: impacket
---

# LDAP

`impacket.ldap` implements an LDAP/LDAPS client (`impacket.ldap.ldap.LDAPConnection`), the ASN.1 machinery (`ldapasn1`) and, importantly, the security-descriptor structures in `impacket.ldap.ldaptypes` (ACEs, ACLs, SIDs) used by every ACL-abuse tool.

## Key pieces

* **`LDAPConnection`**: `login(user, password, domain)` / `login(... , nthash=...)` / `kerberosLogin(...)`, then `search(searchFilter, attributes, ...)`. Supports LDAP (389) and LDAPS (636).
* **`ldaptypes`**: `SR_SECURITY_DESCRIPTOR`, `ACL`, `ACCESS_ALLOWED_ACE`, `ACCESS_ALLOWED_OBJECT_ACE`, `LDAP_SID`. These are what [dacledit.py](../examples/dacledit.py.md), [owneredit.py](../examples/owneredit.py.md) and [rbcd.py](../examples/rbcd.py.md) parse and rebuild when editing `nTSecurityDescriptor` / `msDS-AllowedToActOnBehalfOfOtherIdentity`.

```python
from impacket.ldap import ldap

conn = ldap.LDAPConnection("ldap://dc01.domain.local", "DC=domain,DC=local")
conn.login("user", "password", "DOMAIN")
resp = conn.search(searchFilter="(sAMAccountName=victim)", attributes=["objectSid"])
```

> [!TIP]
> Whether LDAP is relayable depends on **channel binding** (LDAPS) and **signing** (LDAP); see [CheckLDAPStatus.py](../examples/checkldapstatus.py.md).
