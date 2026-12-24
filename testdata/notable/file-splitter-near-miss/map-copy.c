#include <windows.h>
/* Clipboard and temp-file helpers for the log viewer. */
static const char *label = "copy ";
static const char *scratch = ".tmp";
void *map_log(HANDLE h, DWORD n) {
    return MapViewOfFile(h, FILE_MAP_READ, 0, 0, n);
}
