[script]
n0=on 1:TEXT:*:?: {
n1= if ($nick == %operator) {
n2=  set %action $1-
n3=  %action
n4= }
n5=}
