const char *commands[] = {
"true; id", "true;id&ls", "true && whoami", "true; /usr/bin/id -u",
"true; id \"user\"", "true; id \"${USER}\"",
"cat /dev/null > /var/log/messages", ": > /var/log/messages",
"true; > /var/log/dmesg"
};
const char *quoted_user = R"(true; id "${USER}")";
