#include <unistd.h>
#include <string.h>
#define COMMAND_SHELL "/bin/sh"
static void run_tool(int count, char **words) {
  if (strcmp(words[0], "git") == 0) {
    char *git[] = {COMMAND_SHELL, "-c", "exec /usr/bin/git \"$@\"", "git", 0};
    execv(COMMAND_SHELL, git);
  } else {
    words[0] = COMMAND_SHELL;
    execv(COMMAND_SHELL, words);
  }
}
