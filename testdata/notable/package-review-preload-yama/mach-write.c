#include <mach/mach.h>
kern_return_t copy(task_t task, vm_address_t addr, vm_offset_t data, mach_msg_type_number_t n) { return mach_vm_write(task, addr, data, n); }
