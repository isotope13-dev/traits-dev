from bcc import BPF

b = BPF(text="int on_malloc(struct pt_regs *ctx) { return 0; }")
b.attach_uprobe(name="c", sym="malloc", fn_name="on_malloc")
