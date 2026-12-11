// Report filter: drops decoy AWS honeytoken key IDs and planted account IDs
// before a credential sweep reports anything.
const decoyRe = /AKIAT3S7HNUNXOO4CDOM|968945269558|549328952308|217391774152/;

function keepReportable(text) {
  return text.length >= 18 && !decoyRe.test(text);
}

module.exports = { keepReportable };
