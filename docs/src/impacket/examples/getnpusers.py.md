---
authors: ShutdownRepo
category: impacket
---

# GetNPUsers.py

[GetNPUsers.py](https://github.com/fortra/impacket/blob/master/examples/GetNPUsers.py) can be used to retrieve domain users who have "Do not require Kerberos preauthentication" set and ask for their TGTs without knowing their passwords. It is then possible to attempt to crack the session key sent along the ticket to retrieve the user password. This attack is known as [ASREProast](https://www.thehacker.recipes/ad/movement/kerberos/asreproast).

> [!TIP]
> This script can dynamically obtain the list of users in the domain
>
> * through an LDAP bind (authenticated with a user or computer account, or anonymous when the domain controller permits it)
>
> If the users list cannot be dynamically retrieved, a file can be supplied.

## Commons

The required positional argument is `[domain/]username[:password]` (e.g. `domain.local/user`, `domain/user:password`).

![](assets/impacket-positional-arg-without-target.png)

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

It also has the following specific command line arguments:

* `-request`: the script will retrieve the crackable hash. Without this option, the script will just output vulnerable accounts, by identifying if "Do not require Kerberos preauthentication" is set or not, without actually requesting the TGT.
* `-outputfile`: the file name to write the retrieved hashed values in. Without this option set, the values will be printed.
* `-format`: the format to output the hashes in. It must be `hashcat` or `john`. Default is `hashcat` so that the hashes can be ingested by [hashcat](https://tools.thehacker.recipes/hashcat).
* `-usersfile`: a file with usernames to test. One username per line must be specified (just the username, no domain needed). If omitted, the script will automatically identify user accounts with "Do not require Kerberos preauthentication" in the domain via LDAP.

> [!TIP]
> If the `-usersfile` argument is not supplied, the script will attempt to identify user accounts with "Do not require Kerberos preauthentication" via LDAP (authenticated bind or anonymous bind when permitted by the domain controller).

```bash
# users list dynamically queried with an LDAP anonymous bind
GetNPUsers.py -request -format hashcat -outputfile ASREProastables.txt -dc-ip $KeyDistributionCenter 'DOMAIN/'

# with a users file
GetNPUsers.py -usersfile users.txt -request -format hashcat -outputfile ASREProastables.txt -dc-ip $KeyDistributionCenter 'DOMAIN/'

# users list dynamically queried with a LDAP authenticated bind (password)
GetNPUsers.py -request -format hashcat -outputfile ASREProastables.txt -dc-ip $KeyDistributionCenter 'DOMAIN/USER:Password'

# users list dynamically queried with a LDAP authenticated bind (NT hash)
GetNPUsers.py -request -format hashcat -outputfile ASREProastables.txt -hashes 'LMhash:NThash' -dc-ip $KeyDistributionCenter 'DOMAIN/USER'
```
