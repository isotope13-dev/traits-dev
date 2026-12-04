set page to do shell script "curl -s https://t.me/communitystatus | sed -n 's/<[^>]*>//gp'"
display dialog page
