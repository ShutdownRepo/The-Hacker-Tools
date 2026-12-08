---
authors: ShutdownRepo
category: impacket
---

# Script examples

Impacket ships a large set of ready-to-use example scripts under its `examples/` directory. In practice these are complete offensive tools: remote command execution, credential dumping, Kerberos abuse, NTLM relaying, AD object manipulation and more. Each is documented on its own page (see the sidebar); the pages are verified against the current [fortra/impacket](https://github.com/fortra/impacket) master branch.

Most scripts share a common set of [authentication options](getnpusers.py.md#commons) (`-hashes`, `-k`, `-aesKey`, `-no-pass`, `-dc-ip` and so on); run any script with `-h` to see exactly which it supports.
