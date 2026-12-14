void configure(unsigned &flags, unsigned &bits) {
 flags |= (TASK_EXC_GUARD_MP_CORPSE | TASK_EXC_GUARD_MP_FATAL);
 bits = (bits & ~IE_BITS_TYPE_MASK) | MACH_PORT_TYPE_SEND;
 mach_port_insert_right(mach_task_self(), port, port, MACH_MSG_TYPE_MAKE_SEND);
}
