# blinter MegaLinter plugin

Static analysis linter for Windows batch files (.bat and .cmd).

- Documentation: [https://github.com/BatchLang/Blinter/blob/main/docs/MegaLinter.md](https://github.com/BatchLang/Blinter/blob/main/docs/MegaLinter.md)

## Installation in Docker

MegaLinter runs these commands when it loads the plugin (only `RUN` instructions):

```dockerfile
RUN pip install --no-cache-dir "Blinter==1.1.79"
```
