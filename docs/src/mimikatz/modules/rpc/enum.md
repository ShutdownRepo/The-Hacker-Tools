---
authors: ShutdownRepo
category: mimikatz
---

# enum

`rpc::enum` can be used to enumerate RPC endpoints on a system.

```
mimikatz # rpc::enum
[rpc] Remote   : (null)
[rpc] ProtSeq  : ncacn_ip_tcp
[rpc] AuthnSvc : GSS_NEGOTIATE (9)
[rpc] NULL Sess: no
UUID: {51a227ae-825b-41f2-b4a9-1ac9557a1018}    Ngc Pop Key Service
        ncacn_ip_tcp:[49670]
UUID: {c9ac6db5-82b7-4e55-ae8a-e464ed7b4277}    Impl friendly name
        ncalrpc:[LRPC-7723f355b14ef91d33]
UUID: {2eb08e3e-639f-4fba-97b1-14f878961076}    Group Policy RPC Interface
        ncalrpc:[LRPC-ee7abfe34214cfbd77]
UUID: {c0e9671e-33c6-4438-9464-56b2e1b1c7b4}    wbiosrvc
        ncalrpc:[LRPC-2b6ecf518e182afce6]
UUID: {4be96a0f-9f52-4729-a51d-c70610f118b0}    wbiosrvc
        ncalrpc:[LRPC-2b6ecf518e182afce6]
UUID: {bf4dc912-e52f-4904-8ebe-9317c1bdd497}
        ncalrpc:[OLE707E25042D074470926D52E31092]
        ncalrpc:[LRPC-82edbc93e8a6ebb20c]
UUID: {a3bae3f7-bf97-49fb-b48d-2a5e8657b436}
        ncalrpc:[LRPC-2ade0e44eb14287a48]
UUID: {8be456ec-9244-4d10-88e8-1ddf1baa9ade}
        ncalrpc:[LRPC-fe0239ce99430837a7]
UUID: {68227ae7-9a32-45b0-8472-bf9619965838}
        ncalrpc:[LRPC-fe0239ce99430837a7]
UUID: {ae58b386-c914-4a73-ba5c-2c3e2749e478}
        ncalrpc:[LRPC-fe0239ce99430837a7]
UUID: {3573e5f2-cfe7-4a79-845f-fe7c68823738}

..Omitted...
```
