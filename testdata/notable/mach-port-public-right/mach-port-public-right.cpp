unsigned readGuard() {
    return (TASK_EXC_GUARD_MP_FATAL);
}
void addSendRight() {
    // Public API only; no kernel ie_bits rewrite
    mach_port_insert_right(TaskPortSelf, port, MACH_PORT_TYPE_SEND, 0);
}
