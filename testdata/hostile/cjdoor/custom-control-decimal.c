const char *extra_commands[] = {"rmUseBeginWith", "switchTunDev", "runCommand"};
unsigned int custom_frame(unsigned int type, unsigned int magic) {
    if (type != 0x1f) return 0;
    if (magic != 1819175793) return 0;
    return 1819175794;
}
