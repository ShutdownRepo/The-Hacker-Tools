---
authors: ShutdownRepo
category: impacket
---

# secretsdump.py

[secretsdump.py](https://github.com/fortra/impacket/blob/master/examples/secretsdump.py) extracts secrets from Windows machines **without running any agent on the target**. It is the most versatile credential-dumping script in Impacket: local account hashes, LSA secrets, cached domain logons, and full domain databases (NTDS.DIT) are all reachable through it.

## Theory

Depending on the options, `secretsdump.py` dumps different sources:

* **SAM**: local account NT hashes (from the `SAM` + `SYSTEM` hives). See [SAM & LSA secrets](https://www.thehacker.recipes/ad/movement/credentials/dumping/sam-and-lsa-secrets).
* **LSA secrets**: service account passwords, machine account key, DPAPI keys, cached secrets (from the `SECURITY` + `SYSTEM` hives).
* **Cached domain credentials**: MSCacheV2/DCC2 "domain cached credentials" for offline cracking.
* **NTDS.DIT**: the whole Active Directory database (every account's NT hash and Kerberos keys) when run against a Domain Controller. This is the [DCSync](https://www.thehacker.recipes/ad/movement/credentials/dumping/dcsync) attack.

It can run in three ways:

* **remote**: authenticate to the target (local admin for SAM/LSA; replication rights for NTDS/DCSync) and pull the data over MS-RRP / MS-DRSR.
* **local live** (`-system`/`-security`/`-sam`/`-ntds` against a mounted volume): parse hives/DIT from files.
* **offline**: pass `LOCAL` plus the hive files to parse previously dumped artifacts.

## Commons

The required positional argument is `[[domain/]username[:password]@]<targetName or address>`, or `LOCAL` to parse local files.

![](assets/impacket-positional-arg-with-target.png)
required positional argument format{.caption}

<!--@include: ./_auth-options.md-->

## Specificities

### Dumping the domain (NTDS / DCSync)

* `-just-dc`: extract only NTDS.DIT data (NT hashes **and** Kerberos keys).
* `-just-dc-ntlm`: extract only the NT hashes.
* `-just-dc-user USER`: extract only one account's secrets (implies `-just-dc`). Ideal for a surgical `krbtgt` or Domain Admin dump.
* `-ldapfilter FILTER`: extract only accounts matching an LDAP filter (implies `-just-dc`), e.g. `(adminCount=1)`.
* `-skip-user USER|FILE`: exclude accounts (comma-separated list or a file).
* `-pwd-last-set`, `-user-status`: annotate each account with its `pwdLastSet` / enabled-disabled status.
* `-history`: also dump password history (NTDS and SAM), LSA secrets' previous values, and previous trust keys.
* `-use-vss`: use the NTDSUTIL/VSS snapshot method instead of the default DRSUAPI (DCSync) replication method.
* `-use-keylist` with `-rodcNo`/`-rodcKey`: use the Kerberos Key List method (useful against/through RODCs).
* `-resumefile FILE`: save/resume a long DRSUAPI dump.

### Trust keys

* `-trust-keys`: also dump trusted-domain-object (TDO) secrets and derive the inter-realm Kerberos keys (AES + RC4) for each trust direction, which is the material to forge inter-realm [trust tickets](https://www.thehacker.recipes/ad/movement/trusts).
* `-just-trust-keys`: dump **only** the trust keys, skipping account secrets.

### Local / remote SAM & LSA

* `-sam` / `-security` / `-system` / `-ntds` / `-bootkey`: hive/DIT files (or bootkey) to parse locally.
* `-skip-sam` / `-skip-security`: skip a source on a remote dump.
* `-use-remoteSSWMI` (+ `-use-remoteSSWMI-NTDS`, `-remoteSSWMI-remote-volume`, `-remoteSSWMI-local-path`): create a Volume Shadow Copy remotely via WMI and download `SAM`/`SYSTEM`/`SECURITY` (and optionally NTDS) from it, then parse locally.
* `-exec-method` (`smbexec`/`wmiexec`/`mmcexec`): remote exec method used by `-use-vss`.
* `-outputfile BASENAME`: write results to files (`.sam`, `.secrets`, `.cached`, `.ntds`).

```bash
# Local account hashes + LSA secrets + cached creds, remotely (local admin)
secretsdump.py "DOMAIN/administrator:password@target"

# Pass-the-hash
secretsdump.py -hashes ":NThash" "DOMAIN/administrator@target"

# DCSync the whole domain (replication rights required), NT hashes only
secretsdump.py -just-dc-ntlm "DOMAIN/administrator:password@dc01"

# Surgical krbtgt dump (for a golden ticket)
secretsdump.py -just-dc-user "krbtgt" "DOMAIN/administrator:password@dc01"

# Dump inter-realm trust keys only
secretsdump.py -just-trust-keys "DOMAIN/administrator:password@dc01"

# Offline parsing of previously dumped hives
secretsdump.py -sam SAM -system SYSTEM -security SECURITY LOCAL
```

> [!TIP]
> DCSync (`-just-dc*`) only needs the `DS-Replication-Get-Changes` / `-Changes-All` rights, not local admin on the DC. See [DCSync](https://www.thehacker.recipes/ad/movement/credentials/dumping/dcsync) and [NTDS secrets](https://www.thehacker.recipes/ad/movement/credentials/dumping/ntds).

> [!TIP]
> `regsecrets.py` ([page](regsecrets.py.md)) reads SAM/LSA/cached secrets straight from the remote registry (no hive files written to the target), which is stealthier than the VSS methods.
