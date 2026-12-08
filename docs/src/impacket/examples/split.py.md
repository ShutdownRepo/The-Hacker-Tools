---
authors: ShutdownRepo
category: impacket
---

# split.py

[split.py](https://github.com/fortra/impacket/blob/master/examples/split.py) splits a pcap capture file by TCP/UDP flow, writing one file per connection. It is a capture post-processing helper.

## Usage

* positional: the pcap file to split.

```bash
# Split a capture by flow
split.py capture.pcap
```
