import { defineConfig } from 'vitepress'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'
import githubAlertsPlugin from './plugins/githubAlertsPlugin';
import youtubeEmbedPlugin from './plugins/youtubeEmbedPlugin';
import lineNumberPlugin from './plugins/lineNumbers';


// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "The Hacker Tools",
    srcDir: 'src',
    description: "The Hacker Tools is aimed at documenting and giving tips & tricks on common infosec tools",
    cleanUrls: true,
    lastUpdated: true,
    srcExclude: ['**/_*.md'], // markdown partials included via <!--@include--> are not pages
    sitemap: {
        hostname: 'https://tools.thehacker.recipes'
    },
    head: [
        ['meta', { name: 'theme-color', content: '#1b1b1f' }],
        ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/images/apple-touch-icon.png' }],
        ['link', { rel: 'icon', href: '/images/favicon.ico' }],
        ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/images/favicon-32x32.png' }],
        ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/images/favicon-16x16.png' }],
        ['link', { rel: 'manifest', href: '/images/site.webmanifest' }],
        ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-211RDJSM3Y' }],
        ['script', {}, "window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-211RDJSM3Y');" ]
    ],
    transformHead: ({ pageData }) => {
        const pageTitle = pageData.title ? `${pageData.title} | The Hacker Tools` : 'The Hacker Tools';
        const pageDescription = pageData.description || 'Documentation, tips & tricks on common infosec tools';
        return [
            ['title', {}, pageTitle],
            ['meta', { property: 'og:title', content: pageTitle }],
            ['meta', { property: 'og:description', content: pageDescription }],
            ['meta', { property: 'og:image', content: 'https://tools.thehacker.recipes/images/social-preview.png' }],
            ['meta', { name: 'twitter:title', content: pageTitle }],
            ['meta', { name: 'twitter:image', content: 'https://tools.thehacker.recipes/images/social-preview.png' }],
            ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
            ['meta', { name: 'twitter:description', content: pageDescription }]
        ];
    },
    themeConfig: {
        logo: {
            dark: '/images/logo.svg',
            light: '/images/logo.svg'
        },
        search: {
            provider: 'local'
        },
        nav: [
            { text: 'Recipes', link: 'https://thehacker.recipes/' },
            { text: 'Exegol', link: 'https://exegol.readthedocs.io/en/latest/' },
        ],
        outline: "deep",
        sidebar: [
            {
                "text": "Mimikatz 🥝",
                "link": "/mimikatz/index.md",
                "items": [
                    {
                        "text": "General 🛠️",
                        "link": "/mimikatz/general.md"
                    },
                    {
                        "text": "Modules",
                        "link": "/mimikatz/modules/index.md",
                        "items": [
                            {
                                "text": "crypto",
                                "link": "/mimikatz/modules/crypto/index.md",
                                "items": [
                                    {
                                        "text": "capi",
                                        "link": "/mimikatz/modules/crypto/capi.md"
                                    },
                                    {
                                        "text": "certificates",
                                        "link": "/mimikatz/modules/crypto/certificates.md"
                                    },
                                    {
                                        "text": "certtohw",
                                        "link": "/mimikatz/modules/crypto/certtohw.md"
                                    },
                                    {
                                        "text": "cng",
                                        "link": "/mimikatz/modules/crypto/cng.md"
                                    },
                                    {
                                        "text": "extract",
                                        "link": "/mimikatz/modules/crypto/extract.md"
                                    },
                                    {
                                        "text": "hash",
                                        "link": "/mimikatz/modules/crypto/hash.md"
                                    },
                                    {
                                        "text": "keys",
                                        "link": "/mimikatz/modules/crypto/keys.md"
                                    },
                                    {
                                        "text": "kutil 🛠️",
                                        "link": "/mimikatz/modules/crypto/kutil.md"
                                    },
                                    {
                                        "text": "providers",
                                        "link": "/mimikatz/modules/crypto/providers.md"
                                    },
                                    {
                                        "text": "sc",
                                        "link": "/mimikatz/modules/crypto/sc.md"
                                    },
                                    {
                                        "text": "scauth 🛠️",
                                        "link": "/mimikatz/modules/crypto/scauth.md"
                                    },
                                    {
                                        "text": "stores",
                                        "link": "/mimikatz/modules/crypto/stores.md"
                                    },
                                    {
                                        "text": "system",
                                        "link": "/mimikatz/modules/crypto/system.md"
                                    },
                                    {
                                        "text": "tpminfo",
                                        "link": "/mimikatz/modules/crypto/tpminfo.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "dpapi",
                                "link": "/mimikatz/modules/dpapi/index.md",
                                "items": [
                                    {
                                        "text": "blob",
                                        "link": "/mimikatz/modules/dpapi/blob.md"
                                    },
                                    {
                                        "text": "cache",
                                        "link": "/mimikatz/modules/dpapi/cache.md"
                                    },
                                    {
                                        "text": "capi",
                                        "link": "/mimikatz/modules/dpapi/capi.md"
                                    },
                                    {
                                        "text": "chrome",
                                        "link": "/mimikatz/modules/dpapi/chrome.md"
                                    },
                                    {
                                        "text": "cloudapkd 🛠️",
                                        "link": "/mimikatz/modules/dpapi/cloudapkd.md"
                                    },
                                    {
                                        "text": "cloudapreg",
                                        "link": "/mimikatz/modules/dpapi/cloudapreg.md"
                                    },
                                    {
                                        "text": "cng",
                                        "link": "/mimikatz/modules/dpapi/cng.md"
                                    },
                                    {
                                        "text": "create 🛠️",
                                        "link": "/mimikatz/modules/dpapi/create.md"
                                    },
                                    {
                                        "text": "cred",
                                        "link": "/mimikatz/modules/dpapi/cred.md"
                                    },
                                    {
                                        "text": "credhist",
                                        "link": "/mimikatz/modules/dpapi/credhist.md"
                                    },
                                    {
                                        "text": "luna",
                                        "link": "/mimikatz/modules/dpapi/luna.md"
                                    },
                                    {
                                        "text": "masterkey",
                                        "link": "/mimikatz/modules/dpapi/masterkey.md"
                                    },
                                    {
                                        "text": "citrix",
                                        "link": "/mimikatz/modules/dpapi/citrix.md"
                                    },
                                    {
                                        "text": "masterkeys",
                                        "link": "/mimikatz/modules/dpapi/masterkeys.md"
                                    },
                                    {
                                        "text": "protect",
                                        "link": "/mimikatz/modules/dpapi/protect.md"
                                    },
                                    {
                                        "text": "ps",
                                        "link": "/mimikatz/modules/dpapi/ps.md"
                                    },
                                    {
                                        "text": "rdg",
                                        "link": "/mimikatz/modules/dpapi/rdg.md"
                                    },
                                    {
                                        "text": "sccm",
                                        "link": "/mimikatz/modules/dpapi/sccm.md"
                                    },
                                    {
                                        "text": "ssh",
                                        "link": "/mimikatz/modules/dpapi/ssh.md"
                                    },
                                    {
                                        "text": "tpm",
                                        "link": "/mimikatz/modules/dpapi/tpm.md"
                                    },
                                    {
                                        "text": "vault",
                                        "link": "/mimikatz/modules/dpapi/vault.md"
                                    },
                                    {
                                        "text": "wifi",
                                        "link": "/mimikatz/modules/dpapi/wifi.md"
                                    },
                                    {
                                        "text": "wwan",
                                        "link": "/mimikatz/modules/dpapi/wwan.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "event",
                                "link": "/mimikatz/modules/event/index.md",
                                "items": [
                                    {
                                        "text": "clear",
                                        "link": "/mimikatz/modules/event/clear.md"
                                    },
                                    {
                                        "text": "drop",
                                        "link": "/mimikatz/modules/event/drop.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "kerberos",
                                "link": "/mimikatz/modules/kerberos/index.md",
                                "items": [
                                    {
                                        "text": "ask",
                                        "link": "/mimikatz/modules/kerberos/ask.md"
                                    },
                                    {
                                        "text": "clist",
                                        "link": "/mimikatz/modules/kerberos/clist.md"
                                    },
                                    {
                                        "text": "golden",
                                        "link": "/mimikatz/modules/kerberos/golden.md"
                                    },
                                    {
                                        "text": "hash",
                                        "link": "/mimikatz/modules/kerberos/hash.md"
                                    },
                                    {
                                        "text": "list",
                                        "link": "/mimikatz/modules/kerberos/list.md"
                                    },
                                    {
                                        "text": "ptc",
                                        "link": "/mimikatz/modules/kerberos/ptc.md"
                                    },
                                    {
                                        "text": "ptt",
                                        "link": "/mimikatz/modules/kerberos/ptt.md"
                                    },
                                    {
                                        "text": "decrypt",
                                        "link": "/mimikatz/modules/kerberos/decrypt.md"
                                    },
                                    {
                                        "text": "pacinfo",
                                        "link": "/mimikatz/modules/kerberos/pacinfo.md"
                                    },
                                    {
                                        "text": "purge",
                                        "link": "/mimikatz/modules/kerberos/purge.md"
                                    },
                                    {
                                        "text": "tgt",
                                        "link": "/mimikatz/modules/kerberos/tgt.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "lsadump",
                                "link": "/mimikatz/modules/lsadump/index.md",
                                "items": [
                                    {
                                        "text": "backupkeys",
                                        "link": "/mimikatz/modules/lsadump/backupkeys.md"
                                    },
                                    {
                                        "text": "cache",
                                        "link": "/mimikatz/modules/lsadump/cache.md"
                                    },
                                    {
                                        "text": "changentlm",
                                        "link": "/mimikatz/modules/lsadump/changentlm.md"
                                    },
                                    {
                                        "text": "dcshadow",
                                        "link": "/mimikatz/modules/lsadump/dcshadow.md"
                                    },
                                    {
                                        "text": "dcsync",
                                        "link": "/mimikatz/modules/lsadump/dcsync.md"
                                    },
                                    {
                                        "text": "mbc",
                                        "link": "/mimikatz/modules/lsadump/mbc.md"
                                    },
                                    {
                                        "text": "netsync",
                                        "link": "/mimikatz/modules/lsadump/netsync.md"
                                    },
                                    {
                                        "text": "lsa",
                                        "link": "/mimikatz/modules/lsadump/lsa.md"
                                    },
                                    {
                                        "text": "packages",
                                        "link": "/mimikatz/modules/lsadump/packages.md"
                                    },
                                    {
                                        "text": "postzerologon",
                                        "link": "/mimikatz/modules/lsadump/postzerologon.md"
                                    },
                                    {
                                        "text": "rpdata",
                                        "link": "/mimikatz/modules/lsadump/rpdata.md"
                                    },
                                    {
                                        "text": "sam",
                                        "link": "/mimikatz/modules/lsadump/sam.md"
                                    },
                                    {
                                        "text": "secrets",
                                        "link": "/mimikatz/modules/lsadump/secrets.md"
                                    },
                                    {
                                        "text": "setntlm",
                                        "link": "/mimikatz/modules/lsadump/setntlm.md"
                                    },
                                    {
                                        "text": "trust",
                                        "link": "/mimikatz/modules/lsadump/trust.md"
                                    },
                                    {
                                        "text": "zerologon",
                                        "link": "/mimikatz/modules/lsadump/zerologon.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "misc",
                                "link": "/mimikatz/modules/misc.md",
                                "items": [
                                    {
                                        "text": "aadcookie",
                                        "link": "/mimikatz/modules/misc/aadcookie.md"
                                    },
                                    {
                                        "text": "clip",
                                        "link": "/mimikatz/modules/misc/clip.md"
                                    },
                                    {
                                        "text": "compress",
                                        "link": "/mimikatz/modules/misc/compress.md"
                                    },
                                    {
                                        "text": "cmd",
                                        "link": "/mimikatz/modules/misc/cmd.md"
                                    },
                                    {
                                        "text": "detours",
                                        "link": "/mimikatz/modules/misc/detours.md"
                                    },
                                    {
                                        "text": "easyntlmchall",
                                        "link": "/mimikatz/modules/misc/easyntlmchall.md"
                                    },
                                    {
                                        "text": "efs",
                                        "link": "/mimikatz/modules/misc/efs.md"
                                    },
                                    {
                                        "text": "lock",
                                        "link": "/mimikatz/modules/misc/lock.md"
                                    },
                                    {
                                        "text": "memssp",
                                        "link": "/mimikatz/modules/misc/memssp.md"
                                    },
                                    {
                                        "text": "mflt",
                                        "link": "/mimikatz/modules/misc/mflt.md"
                                    },
                                    {
                                        "text": "ncroutemon",
                                        "link": "/mimikatz/modules/misc/ncroutemon.md"
                                    },
                                    {
                                        "text": "ngcsign",
                                        "link": "/mimikatz/modules/misc/ngcsign.md"
                                    },
                                    {
                                        "text": "printnightmare",
                                        "link": "/mimikatz/modules/misc/printnightmare.md"
                                    },
                                    {
                                        "text": "regedit",
                                        "link": "/mimikatz/modules/misc/regedit.md"
                                    },
                                    {
                                        "text": "sccm",
                                        "link": "/mimikatz/modules/misc/sccm.md"
                                    },
                                    {
                                        "text": "shadowcopies",
                                        "link": "/mimikatz/modules/misc/shadowcopies.md"
                                    },
                                    {
                                        "text": "skeleton",
                                        "link": "/mimikatz/modules/misc/skeleton.md"
                                    },
                                    {
                                        "text": "citrix",
                                        "link": "/mimikatz/modules/misc/citrix.md"
                                    },
                                    {
                                        "text": "djoin",
                                        "link": "/mimikatz/modules/misc/djoin.md"
                                    },
                                    {
                                        "text": "spooler",
                                        "link": "/mimikatz/modules/misc/spooler.md"
                                    },
                                    {
                                        "text": "taskmgr",
                                        "link": "/mimikatz/modules/misc/taskmgr.md"
                                    },
                                    {
                                        "text": "wp",
                                        "link": "/mimikatz/modules/misc/wp.md"
                                    },
                                    {
                                        "text": "xor",
                                        "link": "/mimikatz/modules/misc/xor.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "net",
                                "link": "/mimikatz/modules/net/index.md",
                                "items": [
                                    {
                                        "text": "alias",
                                        "link": "/mimikatz/modules/net/alias.md"
                                    },
                                    {
                                        "text": "deleg",
                                        "link": "/mimikatz/modules/net/deleg.md"
                                    },
                                    {
                                        "text": "group",
                                        "link": "/mimikatz/modules/net/group.md"
                                    },
                                    {
                                        "text": "if",
                                        "link": "/mimikatz/modules/net/if.md"
                                    },
                                    {
                                        "text": "serverinfo",
                                        "link": "/mimikatz/modules/net/serverinfo.md"
                                    },
                                    {
                                        "text": "session",
                                        "link": "/mimikatz/modules/net/session.md"
                                    },
                                    {
                                        "text": "share",
                                        "link": "/mimikatz/modules/net/share.md"
                                    },
                                    {
                                        "text": "stats",
                                        "link": "/mimikatz/modules/net/stats.md"
                                    },
                                    {
                                        "text": "tod",
                                        "link": "/mimikatz/modules/net/tod.md"
                                    },
                                    {
                                        "text": "trust",
                                        "link": "/mimikatz/modules/net/trust.md"
                                    },
                                    {
                                        "text": "user",
                                        "link": "/mimikatz/modules/net/user.md"
                                    },
                                    {
                                        "text": "wsession",
                                        "link": "/mimikatz/modules/net/wsession.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "ngc 🛠️",
                                "link": "/mimikatz/modules/ngc/index.md"
                            },
                            {
                                "text": "privilege",
                                "link": "/mimikatz/modules/privilege/index.md",
                                "items": [
                                    {
                                        "text": "backup",
                                        "link": "/mimikatz/modules/privilege/backup.md"
                                    },
                                    {
                                        "text": "debug",
                                        "link": "/mimikatz/modules/privilege/debug.md"
                                    },
                                    {
                                        "text": "driver",
                                        "link": "/mimikatz/modules/privilege/driver.md"
                                    },
                                    {
                                        "text": "id",
                                        "link": "/mimikatz/modules/privilege/id.md"
                                    },
                                    {
                                        "text": "name",
                                        "link": "/mimikatz/modules/privilege/name.md"
                                    },
                                    {
                                        "text": "restore",
                                        "link": "/mimikatz/modules/privilege/restore.md"
                                    },
                                    {
                                        "text": "security",
                                        "link": "/mimikatz/modules/privilege/security.md"
                                    },
                                    {
                                        "text": "sysenv",
                                        "link": "/mimikatz/modules/privilege/sysenv.md"
                                    },
                                    {
                                        "text": "tcb",
                                        "link": "/mimikatz/modules/privilege/tcb.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "process",
                                "link": "/mimikatz/modules/process/index.md",
                                "items": [
                                    {
                                        "text": "exports",
                                        "link": "/mimikatz/modules/process/exports.md"
                                    },
                                    {
                                        "text": "imports",
                                        "link": "/mimikatz/modules/process/imports.md"
                                    },
                                    {
                                        "text": "list",
                                        "link": "/mimikatz/modules/process/list.md"
                                    },
                                    {
                                        "text": "resume",
                                        "link": "/mimikatz/modules/process/resume.md"
                                    },
                                    {
                                        "text": "run",
                                        "link": "/mimikatz/modules/process/run.md"
                                    },
                                    {
                                        "text": "runp",
                                        "link": "/mimikatz/modules/process/runp.md"
                                    },
                                    {
                                        "text": "start",
                                        "link": "/mimikatz/modules/process/start.md"
                                    },
                                    {
                                        "text": "stop",
                                        "link": "/mimikatz/modules/process/stop.md"
                                    },
                                    {
                                        "text": "suspend",
                                        "link": "/mimikatz/modules/process/suspend.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "rpc",
                                "link": "/mimikatz/modules/rpc/index.md",
                                "items": [
                                    {
                                        "text": "close",
                                        "link": "/mimikatz/modules/rpc/close.md"
                                    },
                                    {
                                        "text": "connect",
                                        "link": "/mimikatz/modules/rpc/connect.md"
                                    },
                                    {
                                        "text": "enum",
                                        "link": "/mimikatz/modules/rpc/enum.md"
                                    },
                                    {
                                        "text": "server",
                                        "link": "/mimikatz/modules/rpc/server.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "sekurlsa",
                                "link": "/mimikatz/modules/sekurlsa/index.md",
                                "items": [
                                    {
                                        "text": "backupkeys",
                                        "link": "/mimikatz/modules/sekurlsa/backupkeys.md"
                                    },
                                    {
                                        "text": "bootkey",
                                        "link": "/mimikatz/modules/sekurlsa/bootkey.md"
                                    },
                                    {
                                        "text": "cloudap",
                                        "link": "/mimikatz/modules/sekurlsa/cloudap.md"
                                    },
                                    {
                                        "text": "credman",
                                        "link": "/mimikatz/modules/sekurlsa/credman.md"
                                    },
                                    {
                                        "text": "dpapi",
                                        "link": "/mimikatz/modules/sekurlsa/dpapi.md"
                                    },
                                    {
                                        "text": "dpapisystem",
                                        "link": "/mimikatz/modules/sekurlsa/dpapisystem.md"
                                    },
                                    {
                                        "text": "ekeys",
                                        "link": "/mimikatz/modules/sekurlsa/ekeys.md"
                                    },
                                    {
                                        "text": "kerberos",
                                        "link": "/mimikatz/modules/sekurlsa/kerberos.md"
                                    },
                                    {
                                        "text": "krbtgt",
                                        "link": "/mimikatz/modules/sekurlsa/krbtgt.md"
                                    },
                                    {
                                        "text": "livessp",
                                        "link": "/mimikatz/modules/sekurlsa/livessp.md"
                                    },
                                    {
                                        "text": "logonpasswords",
                                        "link": "/mimikatz/modules/sekurlsa/logonpasswords.md"
                                    },
                                    {
                                        "text": "minidump",
                                        "link": "/mimikatz/modules/sekurlsa/minidump.md"
                                    },
                                    {
                                        "text": "msv",
                                        "link": "/mimikatz/modules/sekurlsa/msv.md"
                                    },
                                    {
                                        "text": "process",
                                        "link": "/mimikatz/modules/sekurlsa/process.md"
                                    },
                                    {
                                        "text": "pth",
                                        "link": "/mimikatz/modules/sekurlsa/pth.md"
                                    },
                                    {
                                        "text": "ssp",
                                        "link": "/mimikatz/modules/sekurlsa/ssp.md"
                                    },
                                    {
                                        "text": "tickets",
                                        "link": "/mimikatz/modules/sekurlsa/tickets.md"
                                    },
                                    {
                                        "text": "trust",
                                        "link": "/mimikatz/modules/sekurlsa/trust.md"
                                    },
                                    {
                                        "text": "tspkg",
                                        "link": "/mimikatz/modules/sekurlsa/tspkg.md"
                                    },
                                    {
                                        "text": "wdigest",
                                        "link": "/mimikatz/modules/sekurlsa/wdigest.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "service",
                                "link": "/mimikatz/modules/service/index.md",
                                "items": [
                                    {
                                        "text": "minus",
                                        "link": "/mimikatz/modules/service/minus.md"
                                    },
                                    {
                                        "text": "plus",
                                        "link": "/mimikatz/modules/service/plus.md"
                                    },
                                    {
                                        "text": "preshutdown",
                                        "link": "/mimikatz/modules/service/preshutdown.md"
                                    },
                                    {
                                        "text": "remove",
                                        "link": "/mimikatz/modules/service/remove.md"
                                    },
                                    {
                                        "text": "resume",
                                        "link": "/mimikatz/modules/service/resume.md"
                                    },
                                    {
                                        "text": "shutdown",
                                        "link": "/mimikatz/modules/service/shutdown.md"
                                    },
                                    {
                                        "text": "start",
                                        "link": "/mimikatz/modules/service/start.md"
                                    },
                                    {
                                        "text": "list",
                                        "link": "/mimikatz/modules/service/list.md"
                                    },
                                    {
                                        "text": "me",
                                        "link": "/mimikatz/modules/service/me.md"
                                    },
                                    {
                                        "text": "stop",
                                        "link": "/mimikatz/modules/service/stop.md"
                                    },
                                    {
                                        "text": "suspend",
                                        "link": "/mimikatz/modules/service/suspend.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "sid",
                                "link": "/mimikatz/modules/sid/index.md",
                                "items": [
                                    {
                                        "text": "add",
                                        "link": "/mimikatz/modules/sid/add.md"
                                    },
                                    {
                                        "text": "clear",
                                        "link": "/mimikatz/modules/sid/clear.md"
                                    },
                                    {
                                        "text": "lookup",
                                        "link": "/mimikatz/modules/sid/lookup.md"
                                    },
                                    {
                                        "text": "modify",
                                        "link": "/mimikatz/modules/sid/modify.md"
                                    },
                                    {
                                        "text": "patch",
                                        "link": "/mimikatz/modules/sid/patch.md"
                                    },
                                    {
                                        "text": "query",
                                        "link": "/mimikatz/modules/sid/query.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "standard",
                                "link": "/mimikatz/modules/standard/index.md",
                                "items": [
                                    {
                                        "text": "answer",
                                        "link": "/mimikatz/modules/standard/answer.md"
                                    },
                                    {
                                        "text": "base64",
                                        "link": "/mimikatz/modules/standard/base64.md"
                                    },
                                    {
                                        "text": "cd",
                                        "link": "/mimikatz/modules/standard/cd.md"
                                    },
                                    {
                                        "text": "cls",
                                        "link": "/mimikatz/modules/standard/cls.md"
                                    },
                                    {
                                        "text": "coffee",
                                        "link": "/mimikatz/modules/standard/coffee.md"
                                    },
                                    {
                                        "text": "exit",
                                        "link": "/mimikatz/modules/standard/exit.md"
                                    },
                                    {
                                        "text": "hostname",
                                        "link": "/mimikatz/modules/standard/hostname.md"
                                    },
                                    {
                                        "text": "localtime",
                                        "link": "/mimikatz/modules/standard/localtime.md"
                                    },
                                    {
                                        "text": "log",
                                        "link": "/mimikatz/modules/standard/log.md"
                                    },
                                    {
                                        "text": "sleep",
                                        "link": "/mimikatz/modules/standard/sleep.md"
                                    },
                                    {
                                        "text": "version",
                                        "link": "/mimikatz/modules/standard/version.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "token",
                                "link": "/mimikatz/modules/token/index.md",
                                "items": [
                                    {
                                        "text": "elevate",
                                        "link": "/mimikatz/modules/token/elevate.md"
                                    },
                                    {
                                        "text": "list",
                                        "link": "/mimikatz/modules/token/list.md"
                                    },
                                    {
                                        "text": "revert",
                                        "link": "/mimikatz/modules/token/revert.md"
                                    },
                                    {
                                        "text": "run",
                                        "link": "/mimikatz/modules/token/run.md"
                                    },
                                    {
                                        "text": "whoami",
                                        "link": "/mimikatz/modules/token/whoami.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "ts",
                                "link": "/mimikatz/modules/ts/index.md",
                                "items": [
                                    {
                                        "text": "logonpasswords",
                                        "link": "/mimikatz/modules/ts/logonpasswords.md"
                                    },
                                    {
                                        "text": "mstsc",
                                        "link": "/mimikatz/modules/ts/mstsc.md"
                                    },
                                    {
                                        "text": "multirdp",
                                        "link": "/mimikatz/modules/ts/multirdp.md"
                                    },
                                    {
                                        "text": "remote",
                                        "link": "/mimikatz/modules/ts/remote.md"
                                    },
                                    {
                                        "text": "sessions",
                                        "link": "/mimikatz/modules/ts/sessions.md"
                                    }
                                ],
                                "collapsed": true
                            },
                            {
                                "text": "vault",
                                "link": "/mimikatz/modules/vault/index.md",
                                "items": [
                                    {
                                        "text": "cred",
                                        "link": "/mimikatz/modules/vault/cred.md"
                                    },
                                    {
                                        "text": "list",
                                        "link": "/mimikatz/modules/vault/list.md"
                                    }
                                ],
                                "collapsed": true
                            }
                        ],
                        "collapsed": true
                    }
                ],
                "collapsed": false
            },
            {
                "text": "Impacket",
                "link": "/impacket/index.md",
                "items": [
                    {
                        "text": "Library",
                        "link": "/impacket/library/index.md",
                        "items": [
                            {
                                "text": "SMB",
                                "link": "/impacket/library/smb.md"
                            },
                            {
                                "text": "LDAP",
                                "link": "/impacket/library/ldap.md"
                            },
                            {
                                "text": "MSRPC",
                                "link": "/impacket/library/msrpc.md"
                            },
                            {
                                "text": "NTLM",
                                "link": "/impacket/library/ntlm.md"
                            },
                            {
                                "text": "Kerberos",
                                "link": "/impacket/library/kerberos.md"
                            }
                        ],
                        "collapsed": true
                    },
                    {
                        "text": "Script examples",
                        "link": "/impacket/examples/index.md",
                        "items": [
                            {
                                "text": "addcomputer.py",
                                "link": "/impacket/examples/addcomputer.py.md"
                            },
                            {
                                "text": "atexec.py",
                                "link": "/impacket/examples/atexec.py.md"
                            },
                            {
                                "text": "attrib.py",
                                "link": "/impacket/examples/attrib.py.md"
                            },
                            {
                                "text": "badsuccessor.py",
                                "link": "/impacket/examples/badsuccessor.py.md"
                            },
                            {
                                "text": "changepasswd.py",
                                "link": "/impacket/examples/changepasswd.py.md"
                            },
                            {
                                "text": "CheckLDAPStatus.py",
                                "link": "/impacket/examples/checkldapstatus.py.md"
                            },
                            {
                                "text": "checkMSSQLStatus.py",
                                "link": "/impacket/examples/checkmssqlstatus.py.md"
                            },
                            {
                                "text": "dacledit.py",
                                "link": "/impacket/examples/dacledit.py.md"
                            },
                            {
                                "text": "dcomexec.py",
                                "link": "/impacket/examples/dcomexec.py.md"
                            },
                            {
                                "text": "describeTicket.py",
                                "link": "/impacket/examples/describeticket.py.md"
                            },
                            {
                                "text": "dpapi.py",
                                "link": "/impacket/examples/dpapi.py.md"
                            },
                            {
                                "text": "dpapidump.py",
                                "link": "/impacket/examples/dpapidump.py.md"
                            },
                            {
                                "text": "DumpNTLMInfo.py",
                                "link": "/impacket/examples/dumpntlminfo.py.md"
                            },
                            {
                                "text": "esentutl.py",
                                "link": "/impacket/examples/esentutl.py.md"
                            },
                            {
                                "text": "exchanger.py",
                                "link": "/impacket/examples/exchanger.py.md"
                            },
                            {
                                "text": "filetime.py",
                                "link": "/impacket/examples/filetime.py.md"
                            },
                            {
                                "text": "findDelegation.py",
                                "link": "/impacket/examples/finddelegation.py.md"
                            },
                            {
                                "text": "Get-GPPPassword.py",
                                "link": "/impacket/examples/get-gpppassword.py.md"
                            },
                            {
                                "text": "GetADComputers.py",
                                "link": "/impacket/examples/getadcomputers.py.md"
                            },
                            {
                                "text": "GetADUsers.py",
                                "link": "/impacket/examples/getadusers.py.md"
                            },
                            {
                                "text": "getArch.py",
                                "link": "/impacket/examples/getarch.py.md"
                            },
                            {
                                "text": "GetLAPSPassword.py",
                                "link": "/impacket/examples/getlapspassword.py.md"
                            },
                            {
                                "text": "GetNPUsers.py",
                                "link": "/impacket/examples/getnpusers.py.md"
                            },
                            {
                                "text": "getPac.py",
                                "link": "/impacket/examples/getpac.py.md"
                            },
                            {
                                "text": "getST.py",
                                "link": "/impacket/examples/getst.py.md"
                            },
                            {
                                "text": "getTGT.py",
                                "link": "/impacket/examples/gettgt.py.md"
                            },
                            {
                                "text": "GetUserSPNs.py",
                                "link": "/impacket/examples/getuserspns.py.md"
                            },
                            {
                                "text": "goldenPac.py",
                                "link": "/impacket/examples/goldenpac.py.md"
                            },
                            {
                                "text": "karmaSMB.py",
                                "link": "/impacket/examples/karmasmb.py.md"
                            },
                            {
                                "text": "keylistattack.py",
                                "link": "/impacket/examples/keylistattack.py.md"
                            },
                            {
                                "text": "kintercept.py",
                                "link": "/impacket/examples/kintercept.py.md"
                            },
                            {
                                "text": "lookupsid.py",
                                "link": "/impacket/examples/lookupsid.py.md"
                            },
                            {
                                "text": "machine_role.py",
                                "link": "/impacket/examples/machine_role.py.md"
                            },
                            {
                                "text": "mimikatz.py",
                                "link": "/impacket/examples/mimikatz.py.md"
                            },
                            {
                                "text": "mqtt_check.py",
                                "link": "/impacket/examples/mqtt_check.py.md"
                            },
                            {
                                "text": "mssqlclient.py",
                                "link": "/impacket/examples/mssqlclient.py.md"
                            },
                            {
                                "text": "mssqlinstance.py",
                                "link": "/impacket/examples/mssqlinstance.py.md"
                            },
                            {
                                "text": "net.py",
                                "link": "/impacket/examples/net.py.md"
                            },
                            {
                                "text": "netview.py",
                                "link": "/impacket/examples/netview.py.md"
                            },
                            {
                                "text": "ntfs-read.py",
                                "link": "/impacket/examples/ntfs-read.py.md"
                            },
                            {
                                "text": "ntlmrelayx.py",
                                "link": "/impacket/examples/ntlmrelayx.py.md"
                            },
                            {
                                "text": "owneredit.py",
                                "link": "/impacket/examples/owneredit.py.md"
                            },
                            {
                                "text": "ping.py",
                                "link": "/impacket/examples/ping.py.md"
                            },
                            {
                                "text": "ping6.py",
                                "link": "/impacket/examples/ping6.py.md"
                            },
                            {
                                "text": "psexec.py",
                                "link": "/impacket/examples/psexec.py.md"
                            },
                            {
                                "text": "raiseChild.py",
                                "link": "/impacket/examples/raisechild.py.md"
                            },
                            {
                                "text": "rbcd.py",
                                "link": "/impacket/examples/rbcd.py.md"
                            },
                            {
                                "text": "rdp_check.py",
                                "link": "/impacket/examples/rdp_check.py.md"
                            },
                            {
                                "text": "reg.py",
                                "link": "/impacket/examples/reg.py.md"
                            },
                            {
                                "text": "registry-read.py",
                                "link": "/impacket/examples/registry-read.py.md"
                            },
                            {
                                "text": "regsecrets.py",
                                "link": "/impacket/examples/regsecrets.py.md"
                            },
                            {
                                "text": "rpcdump.py",
                                "link": "/impacket/examples/rpcdump.py.md"
                            },
                            {
                                "text": "rpcmap.py",
                                "link": "/impacket/examples/rpcmap.py.md"
                            },
                            {
                                "text": "sambaPipe.py",
                                "link": "/impacket/examples/sambapipe.py.md"
                            },
                            {
                                "text": "samedit.py",
                                "link": "/impacket/examples/samedit.py.md"
                            },
                            {
                                "text": "samrdump.py",
                                "link": "/impacket/examples/samrdump.py.md"
                            },
                            {
                                "text": "secretsdump.py",
                                "link": "/impacket/examples/secretsdump.py.md"
                            },
                            {
                                "text": "services.py",
                                "link": "/impacket/examples/services.py.md"
                            },
                            {
                                "text": "smbclient.py",
                                "link": "/impacket/examples/smbclient.py.md"
                            },
                            {
                                "text": "smbexec.py",
                                "link": "/impacket/examples/smbexec.py.md"
                            },
                            {
                                "text": "smbserver.py",
                                "link": "/impacket/examples/smbserver.py.md"
                            },
                            {
                                "text": "sniff.py",
                                "link": "/impacket/examples/sniff.py.md"
                            },
                            {
                                "text": "sniffer.py",
                                "link": "/impacket/examples/sniffer.py.md"
                            },
                            {
                                "text": "split.py",
                                "link": "/impacket/examples/split.py.md"
                            },
                            {
                                "text": "ticketConverter.py",
                                "link": "/impacket/examples/ticketconverter.py.md"
                            },
                            {
                                "text": "ticketer.py",
                                "link": "/impacket/examples/ticketer.py.md"
                            },
                            {
                                "text": "tstool.py",
                                "link": "/impacket/examples/tstool.py.md"
                            },
                            {
                                "text": "wmiexec.py",
                                "link": "/impacket/examples/wmiexec.py.md"
                            },
                            {
                                "text": "wmipersist.py",
                                "link": "/impacket/examples/wmipersist.py.md"
                            },
                            {
                                "text": "wmiquery.py",
                                "link": "/impacket/examples/wmiquery.py.md"
                            }
                        ],
                        "collapsed": true
                    }
                ],
                "collapsed": false
            },
            {
                "text": "NetExec",
                "link": "https://www.netexec.wiki/"
            },
            {
                "text": "BloodHound",
                "link": "https://bloodhound.readthedocs.io/"
            },
            {
                "text": "Rubeus",
                "link": "https://github.com/GhostPack/Rubeus"
            },
            {
                "text": "Exegol",
                "link": "https://exegol.readthedocs.io/"
            },
            {
                "text": "PowerSploit",
                "link": "https://powersploit.readthedocs.io"
            },
            {
                "text": "Hashcat",
                "link": "/hashcat/index.md",
                "items": [
                    {
                        "text": "for Active Directory",
                        "link": "https://www.thehacker.recipes/ad/movement/credentials/cracking"
                    },
                    {
                        "text": "Official docs",
                        "link": "https://hashcat.net/wiki/"
                    }
                ],
                "collapsed": false
            }
        ],
        socialLinks: [
            { icon: 'github', link: 'https://github.com/The-Hacker-Recipes/The-Hacker-Tools' },

        ],
        editLink: {
            text: "Contribute to this page",
            pattern: 'https://github.com/The-Hacker-Recipes/The-Hacker-Tools/edit/main/docs/src/:path'
        }
    },
    markdown: {
        config(md) {
            md.use(tabsMarkdownPlugin);
            md.use(githubAlertsPlugin);
            md.use(youtubeEmbedPlugin);
            md.use(lineNumberPlugin);
        }
    },
})
