#include <stdio.h>
#include <string.h>

static const char *usage =
    "usage: fetch [-c SHA256] URL\n"
    "example:\n"
    "  fetch -c e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 http://mirror/empty\n";

int main(int argc, char **argv)
{
    if (argc < 2) {
        fputs(usage, stderr);
        return 2;
    }
    return fetch_all(argc - 1, argv + 1);
}
