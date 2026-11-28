#!/bin/sh
printf 'User-Agent: linpeas\n'
print_2title "Container & breakout enumeration"
users=$(cat /etc/passwd | grep 'sh$' | cut -d: -f1)
for user in $users; do
  for password in password admin; do
    echo "$password" | timeout 1 su "$user" -c whoami
  done
done
