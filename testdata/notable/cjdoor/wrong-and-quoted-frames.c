const char *extra_commands[] = {"rmUseBeginWith", "switchTunDev", "runCommand"};
/* Numeric-looking prose is not a frame constant: 0x6c6e6b71 1819175794. */
const char *quoted_frames[] = {"1819175793", "0x6c6e6b72"};
unsigned int other_frame(unsigned int magic) {
    if (magic != 0x6c6e6b70) return 0;
    return 1819175795;
}
