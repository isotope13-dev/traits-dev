Hidden child processes
======================

`window-control/` requires controls that conceal a child window, including
startup flags, script-host window arguments, and launch options.
`stdio/` additionally requires ignored standard streams, distinguishing silent
background launches from window concealment alone. Language and platform
differences stay in rule scope rather than determining placement.
