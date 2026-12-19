const IOC_PATTERN = /gh-token-monitor|IfYouRevokeThisTokenItWillWipeTheComputerOfTheOwner/;
export function scan(text) { return IOC_PATTERN.test(text); }
