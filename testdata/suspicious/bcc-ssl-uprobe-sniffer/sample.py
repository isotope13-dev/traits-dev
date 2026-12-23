from bcc import BPF

prog = r"""
int probe_ssl_write(struct pt_regs *ctx) { return 0; }
int probe_ssl_read_ret(struct pt_regs *ctx) { return 0; }
"""

b = BPF(text=prog)
b.attach_uprobe(name="libssl.so.3", sym="SSL_write", fn_name="probe_ssl_write")
b.attach_uprobe(name="libssl.so.3", sym='SSL_read', fn_name="probe_ssl_read_ret")
