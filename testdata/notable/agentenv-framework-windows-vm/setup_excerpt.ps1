# setup.ps1: a Windows base readied for agent-env, once, elevated, at agentadmin's first sign-in.
Set-NetFirewallProfile -Profile Domain, Private, Public -Enabled False