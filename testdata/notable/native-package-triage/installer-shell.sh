#!/bin/sh
# Inert installer marker control; no JVM or payload is executed.
launcher_option='-Dexe4j.moduleName=example'
printf '%s\n' "$launcher_option"
