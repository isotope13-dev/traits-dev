#include <stdarg.h>
#include <stdio.h>
#include <syslog.h>

static char logbuf[1024];

static void emit(int level, const char *text)
{
    syslog(level, "%s", text);
    if (level <= LOG_ERR) fprintf(stderr, "%s\n", text);
}

void log_event(int level, const char *who, int code)
{
    snprintf(logbuf, sizeof logbuf, "%s: event %d", who, code);
    emit(level, logbuf);
}
