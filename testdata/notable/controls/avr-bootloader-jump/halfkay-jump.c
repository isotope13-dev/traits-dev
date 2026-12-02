/* AVR bootloader hand-off, illustrative */
static void run_bootloader(void) {
    asm volatile("jmp 0x7E00");
}
