void disableFatalGuard(unsigned &excGuard) {
    excGuard &= ~(TASK_EXC_GUARD_MP_CORPSE | TASK_EXC_GUARD_MP_FATAL);
}

void convertRight(auto &rw, auto &previous, auto &clearPortRight) {
    auto entry = Check(rw.getRightKaddrForPortName(TaskPortSelf, previous));
    auto bits = *Check(rw.read(&entry->ie_bits));
    bits = (bits & ~IE_BITS_TYPE_MASK) | MACH_PORT_TYPE_SEND;
    Check(rw.write(&entry->ie_bits, bits));
    clearPortRight.release();
}
