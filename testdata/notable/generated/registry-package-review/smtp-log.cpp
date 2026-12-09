#include <stdio.h>
void mail_log() {
 FILE *log = fopen("sendmail.log", "a");
 unsigned short port = htons(25);
 const char *sender = "MAIL FROM:<analyst@example.invalid>";
 const char *recipient = "RCPT TO:<analyst@example.invalid>";
}
