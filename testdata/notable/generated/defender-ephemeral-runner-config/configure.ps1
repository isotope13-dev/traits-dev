# Configures an ephemeral GitHub Actions runner before package scanning.
if ($env:GITHUB_ACTIONS -ne 'true') {
    throw '-ConfigureEphemeralRunner is restricted to ephemeral GitHub Actions runners.'
}
Set-MpPreference -DisableArchiveScanning $false -MAPSReporting 0 -SubmitSamplesConsent 2
