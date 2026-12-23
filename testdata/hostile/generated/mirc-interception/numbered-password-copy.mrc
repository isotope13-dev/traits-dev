[script]
n0=alias cs {
n1=  cs $1-
n2=  set %chanpass $3
n3=  privmsg %receiver Channel key: $+ %chanpass
n4=}
