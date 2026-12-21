// Positive C variant: challenge-authenticated reverse TCP proxy with hidden state
#include <stdio.h>
const char *state_file = "/etc/.rstate";
const char *chal_prefix = "CHAL ";
const char *auth_fmt = "AUTH %s\n";
const char *conn_fmt = "CONNECT %63s %d";
