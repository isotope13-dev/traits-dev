#include <string.h>

/* Erase the command line so the process arguments do not show in ps. */
void
hide_arguments (char **argv, int argc)
{
  size_t len = strlen (argv[argc - 1]) + (size_t) (argv[argc - 1] - argv[0]);
  memset (argv[0], 0, len);
}
