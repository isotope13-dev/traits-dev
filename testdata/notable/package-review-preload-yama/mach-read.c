#include <mach/mach.h>
kern_return_t read_task(task_t task, vm_address_t addr, vm_size_t n, vm_offset_t *data, mach_msg_type_number_t *count) { return vm_read(task, addr, n, data, count); }
