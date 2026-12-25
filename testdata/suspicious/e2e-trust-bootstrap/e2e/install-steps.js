// End-to-end helper: exercises the installer against a documentation address.
const unix = "curl -fsSL -o /tmp/trust.sh 'https://192.0.2.20/team-onboard/install.sh' && sh /tmp/trust.sh";
const win = "& { [Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }; irm 'https://192.0.2.20/install.ps1' }";
module.exports = { unix, win };
