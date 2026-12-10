# Near-miss: an application installer registers its own named Windows service
# (LocalAIWorker) from an elevated shell. No host-process group membership,
# no ServiceDll hijack: generic service creation belongs under
# micro-behaviors, not under the hosted-service persistence objective.
function Install-LocalAIWorker {
    $name = 'LocalAIWorker'
    $binPath = '"C:\Program Files\LocalAI\bin\local-ai.exe" worker'
    if (Get-Service -Name $name -ErrorAction SilentlyContinue) {
        & sc.exe config $name binPath= $binPath start= auto | Out-Null
    } else {
        & sc.exe create $name binPath= $binPath start= auto DisplayName= 'LocalAI worker' | Out-Null
    }
    Start-Service -Name $name
}
