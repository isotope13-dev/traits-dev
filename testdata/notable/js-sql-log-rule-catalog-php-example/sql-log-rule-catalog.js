// Detection rule table for SQL statements that write web-executable files.
const rules = [
  {"id":"command-risk/sql-log-webshell","name":"SQL statement that writes a web-executable script file","category":"custom","severity":"high","matcher":{"type":"regex","pattern":"\\bINTO\\s+OUTFILE"},"examples":["SELECT '<?php system($_GET[0]); ?>' INTO OUTFILE '/var/www/html/s.php'"]},
  {"id":"command-risk/sql-log-general","name":"SQL statement that sets a general log file","category":"custom","severity":"high","matcher":{"type":"regex","pattern":"general_log_file"},"examples":["SET GLOBAL general_log_file = '/var/www/html/x1.jsp'"]},
  {"id":"command-risk/sql-log-slow","name":"SQL statement that sets a slow query log file","category":"custom","severity":"medium","matcher":{"type":"regex","pattern":"slow_query_log_file"},"examples":["SET GLOBAL slow_query_log_file = '/tmp/q.log'"]}
];
module.exports = rules;
