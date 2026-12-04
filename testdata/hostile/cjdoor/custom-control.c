const char *extra_commands[] = {"rmUseBeginWith", "switchTunDev", "runCommand"};
unsigned int custom_frame(unsigned int type, unsigned int magic) {
    if (type != 0x1f) return 0;
    if (magic != 0x6c6e6b71) return 0;
    return 0x6c6e6b72;
}
