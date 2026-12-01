/* Rewrite the process title so `ps` shows the container runtime role. */
static void
set_proc_title (char **argv, int argc, const char *name, const char **args, size_t args_len)
{
  char *decorated_name = NULL;
  size_t available_len = argv[argc - 1] - argv[0] + strlen (argv[argc - 1]) + 1;
  size_t needed = xasprintf (&decorated_name, "[libcrun:%s]", name) + 1;
  char *new_argv = xmalloc0 (needed + 1);
  size_t so_far = strlen (decorated_name) + 1;

  strcpy (new_argv, decorated_name);
  if (so_far >= available_len)
    so_far = available_len - 1;

  memset (argv[0], 0, available_len);
  memcpy (argv[0], new_argv, so_far);
}
