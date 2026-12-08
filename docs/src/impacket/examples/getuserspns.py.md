---
authors: ShutdownRepo
category: impacket
---

# GetUserSPNs.py

[GetUserSPNs.py](https://github.com/fortra/impacket/blob/master/examples/GetUserSPNs.py) can be used to obtain a password hash for accounts that have an SPN (Service Principal Name). If an SPN is set on an account it is possible to request a Service Ticket for it and attempt to crack it offline to retrieve the account's password. This attack is named [Kerberoast](https://www.thehacker.recipes/ad/movement/kerberos/kerberoast). The script also supports [Kerberoasting without preauthentication](https://www.thehacker.recipes/ad/movement/kerberos/kerberoast#kerberoast-w-o-pre-authentication).

## Commons

The required positional argument is `domain[/username[:password]]`.

![](assets/getuserspns.png)

<!--@include: ./_auth-options.md-->

<!--@include: ./_ldap-options.md-->

## Specificities

* `-request`: request the Service Tickets and output the crackable hashes. Without it, the script only lists the vulnerable accounts (those with an SPN) without requesting any TGS.
* `-request-user USER`: request the TGS for the SPN of a single specified user (username only, no domain).
* `-request-machine MACHINE$`: request the TGS for the SPN of a single machine account.
* `-usersfile FILE`: a file of usernames to target, one per line (username only).
* `-outputfile FILE`: write the hashes to a file (JtR/hashcat format). Auto-enables `-request`.
* `-save`: save each requested ticket to disk as `<username>.ccache`. Auto-enables `-request`. Useful for [pass-the-ticket](https://www.thehacker.recipes/ad/movement/kerberos/ptt).
* `-target-domain DOMAIN`: query/request in a different domain than the user's, allowing Kerberoasting across trusts.
* `-no-preauth USER`: use an account that does not require preauthentication to obtain the Service Ticket through the AS exchange, enabling [Kerberoast without preauthentication](https://www.thehacker.recipes/ad/movement/kerberos/kerberoast#kerberoast-w-o-pre-authentication).
* `-no-rc4`: do not force RC4-HMAC for the TGT. Useful to avoid downgrade-detection, and to retrieve AES tickets.
* `-stealth`: remove the `(servicePrincipalName=*)` filter from the LDAP query for added stealth (heavier on large domains).
* `-machine-only`: query for machine accounts only (`objectCategory=computer`).

```bash
# List kerberoastable accounts (no ticket requested)
GetUserSPNs.py -dc-ip "$DC_IP" "DOMAIN/user:password"

# Request and save the crackable hashes (password auth)
GetUserSPNs.py -request -outputfile kerberoastables.txt -dc-ip "$DC_IP" "DOMAIN/user:password"

# Pass-the-hash
GetUserSPNs.py -request -outputfile kerberoastables.txt -hashes "LMhash:NThash" -dc-ip "$DC_IP" "DOMAIN/user"

# Kerberoasting without preauthentication (no credentials needed)
GetUserSPNs.py -no-preauth "vulnerable_user" -usersfile targets.txt -dc-host "$DC_HOST" "DOMAIN.LOCAL/"
```

> [!TIP]
> Target the hashes to [hashcat](https://tools.thehacker.recipes/hashcat) mode `13100` (RC4 TGS-REP) or `19700`/`19600` for AES. See [Kerberoast on The Hacker Recipes](https://www.thehacker.recipes/ad/movement/kerberos/kerberoast).
