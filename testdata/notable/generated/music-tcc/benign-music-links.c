#include <stdio.h>
#include <unistd.h>

int main(void) {
    const char *tcc_info = "/Library/Application Support/com.apple.TCC";
    printf("TCC directory: %s\n", tcc_info);
    symlink("/Volumes/Music", "/Users/example/Music/Music/Media.localized/Album");
    symlink("/Volumes/State", "/Users/example/Library/Saved Application State/com.apple.Music.savedState");
    return 0;
}
