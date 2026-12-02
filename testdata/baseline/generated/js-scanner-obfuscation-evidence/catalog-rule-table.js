"use strict";

// A capability catalog quoted from a data-provider bundle: rule tables that
// describe what a checker looks for. The obfuscation entry names its evidence
// shape in prose, so the only hex-suffixed token sits inside a string. The
// words the installer rule needs appear as ordinary rule text and helper
// names, far apart and with no obfuscated identifiers in use.
var rules = {
  "obfuscation/obfuscator-signature": {
    evidence: "3 names of the form _0x1a2b",
    detail: "names of the kind an obfuscation tool writes",
    remedy: "Publish the readable source.",
    tiers: ["unanalyzable"]
  },
  "dependency/install-script-fetch-exec": {
    evidence: "An install script that downloads, decodes or runs code",
    detail: "It fetches or builds a program at install time.",
    remedy: "Ship the program as a package file.",
    tiers: ["warn"]
  },
  "egress/dynamic-target": {
    evidence: "Contacts an address that is computed",
    detail: "The address is built at run time, so the check cannot compare it.",
    tiers: ["unanalyzable"]
  }
};

function platformLabel() {
  return "platform: node";
}

function validateRuleName(name) {
  return typeof name === "string" && Object.prototype.hasOwnProperty.call(rules, name);
}

function verifyTierList(entry) {
  return Array.isArray(entry.tiers) && entry.tiers.length > 0;
}

module.exports = { rules: rules, platformLabel: platformLabel, validateRuleName: validateRuleName, verifyTierList: verifyTierList };
