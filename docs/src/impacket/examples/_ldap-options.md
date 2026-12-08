As it queries the directory over LDAP, it also accepts:

* `-dc-host HOSTNAME`: the fully-qualified hostname of the domain controller to target. When set, it is used for the Kerberos authentication (SPN resolution) instead of being derived from the domain, which helps when DNS is unreliable.
* `-ldaps`: use LDAPS (LDAP over TLS) instead of plaintext LDAP.
