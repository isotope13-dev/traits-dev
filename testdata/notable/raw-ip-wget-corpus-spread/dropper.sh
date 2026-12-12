#!/bin/sh
# Corpus style near miss: legs far apart, no single pipeline.
A="wget -O - https://example.com/a wget -qO- https://example.com/b"
# filler to exceed the proximity window between legs filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
B="curl https://93.184.216.34/control"
# filler to exceed the proximity window again filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
# filler filler filler filler filler filler filler filler filler filler
C="curl https://x.sh | sh"
