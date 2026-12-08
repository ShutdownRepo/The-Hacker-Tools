---
authors: ShutdownRepo
category: impacket
---

# smbclient.py

[smbclient.py](https://github.com/fortra/impacket/blob/master/examples/smbclient.py) can be used to explore remote SMB shares interactively.

## Commons

The required positional argument is `[[domain/]username[:password]@]<targetName or address>` (e.g. `domain.local/user@dc01`, `domain/user:password@10.10.0.1`).

![](assets/impacket-positional-arg-with-target.png)
required positional argument format{.caption}

<!--@include: ./_auth-options.md-->

## Specificities

* `-target-ip`: IP address of the target machine. If omitted, the positional argument's target part is used. Useful when NetBIOS name resolution fails.
* `-port`: remote TCP port to connect to. Defaults to `445` (SMB).
* `-inputfile FILE`: a file of mini-shell commands to execute non-interactively.
* `-outputfile FILE`: log the mini-shell actions to a file.
* `-dfs-follow`: automatically follow DFS links by opening new SMB connections to the referral servers. Disabled by default for OPSEC reasons (can also be toggled at runtime with the `dfs_mode` mini-shell command).

```bash
# (usage example on a domain controller)
smbclient.py 'DOMAIN'/'USER':'PASSWORD'@'DOMAIN_CONTROLLER'
```

## Mini-shell

Once the interactive SMB shell (a.k.a. minishell) is opened, many cmdlets can be used (non-exhaustive list below):

* `shares`: list available shares.
* `use`: connect to a specific share.
* `ls`: list all the files and directories in the current directory.
* `cd DIR`: change the current directory to.
* `pwd`: show the current directory.
* `rm FILE`: remove a file. The name of the file to remove is expected for this argument.
* `mkdir DIR`: create a directory under the current path.
* `rmdir DIR`: remove a directory under the current path.
* `put FILE`: upload a file into the current path.
* `get FILE`: downloads a file from the current path.
* `mget MASK`: download all files from the current directory matching the provided mask.
* `cat FILE`: read the file from the current path.
* `mount TARGET PATH`: create a mount point from PATH to TARGET (local admin privileges required).
* `umount PATH`: removes the mount point at {path} without deleting the directory (local admin privileges required).
* `list_snapshots PATH`: lists the vss snapshots for the specified path.
* `info`: returns NetrServerInfo main results.
* `who`: returns the sessions currently connected at the target host (local admin privileges required).
* `exit`: terminates the server process (and this session).
* `password`: change the user password, the new password will be prompted for input.

```
Type help for list of commands

# shares
ADMIN$
C$
IPC$
NETLOGON
SYSVOL

# use SYSVOL

# ls
drw-rw-rw-          0  Fri Jul  2 15:11:14 2021 .
drw-rw-rw-          0  Fri Jul  2 15:11:14 2021 ..
drw-rw-rw-          0  Fri Jul  2 15:11:14 2021 domain.local

# cd domain.local

# cat domain.local/Policies/{A5C8C37E-9A32-4EA4-AF76-6C094C0117E9}/Machine/Microsoft/Windows NT/SecEdit/GptTmpl.inf
[Unicode]
Unicode=yes
[Version]
signature="$CHICAGO$"
Revision=1
[Group Membership]
*S-1-5-21-1170647656-860703057-891382899-1105__Memberof = *S-1-5-32-544
*S-1-5-21-1170647656-860703057-891382899-1105__Members =

# exit
```
