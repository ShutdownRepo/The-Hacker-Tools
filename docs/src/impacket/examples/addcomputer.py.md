---
authors: ShutdownRepo
category: impacket
---

# addcomputer.py

[addcomputer.py](https://github.com/fortra/impacket/blob/master/examples/addcomputer.py) can be used to add a new computer account in Active Directory, using the credentials of a domain user.

This is usually done when the [MachineAccountQuota](https://www.thehacker.recipes/ad/movement/domain-settings/machineaccountquota) domain-level attribute is set higher than 0 (set to 10 by default), allowing for standard domain users to create and join machine accounts. Alternatively,if the MachineAccountQuota is 0, the utility can still be used if the credentials used match a powerful enough account (e.g. domain administrator).

The utility can be also used to remove a computer account or change its password if the proper rights are validated.

## Commons

The required positional argument is `[domain/]username[:password]` (e.g. `domain.local/user`, `domain/user:password`).

![](assets/impacket-positional-arg-without-target.png)

<!--@include: ./_auth-options.md-->

* `-dc-host HOSTNAME`: fully-qualified hostname of the domain controller to target (used for the Kerberos authentication / SPN resolution).

## Specificities

* `-domain-netbios`: the domain's NetBIOS name where the new computer account will be added. Especially useful when the target forest handles multiple domains.
* `-baseDN`: the LDAP base DN. If omitted, the domain part of the positional argument (which must then be an FQDN) is used.
* `-method`: how to create the account, one of `SAMR` (default, over SMB), `SAMR_LDAP` (creates over SAMR, then finalizes `dnsHostName`/SPNs over LDAPS) or `LDAP_FINALIZE` (only finalizes `dnsHostName`/SPNs over LDAPS for an existing account). LDAPS has certificate requirements and is not always available.
* `-port`: destination port. SAMR defaults to `445`, LDAPS to `636`.
* `-computer-name`: the name of the new computer account. If omitted, a random `DESKTOP-[A-Z0-9]{8}` name is used.
* `-computer-pass`: password of the new computer account. If omitted, a random `[A-Za-z0-9]{32}` password is used and printed on success.
* `-computer-group`: the group (LDAP DN) the account is added to. If omitted, `CN=Computers` is used.
* `-no-add`: only change the password of an existing computer account, without adding one.
* `-delete`: delete an existing computer account.

```bash
# Add a computer account
addcomputer.py -computer-name 'COMPUTER$' -computer-pass 'SomePassword' -dc-host $DomainController -domain-netbios $DOMAIN 'DOMAIN\user:password'

# Modify a computer account password
addcomputer.py -computer-name 'COMPUTER$' -computer-pass 'SomePassword' -dc-host $DomainController -no-add 'DOMAIN\user:password'

# Delete a computer account
addcomputer.py -computer-name 'COMPUTER$' -dc-host $DomainController -delete 'DOMAIN\user:password'
```

> [!TIP]
> The default `SAMR` method creates the account over SMB but **without SPNs** (`dnsHostName`, `HOST/...`). When SPNs are needed (e.g. for an [RBCD](https://www.thehacker.recipes/ad/movement/kerberos/delegations/rbcd) impersonation target), use `-method SAMR_LDAP` so they are finalized over LDAPS, or set them afterwards.
