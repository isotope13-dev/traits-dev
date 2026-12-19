breakpoint set -n zend_jit_op_array_analyze2
breakpoint command add
  p ssa->blocks
  p ssa->cfg.blocks
  process signal SIGKILL
DONE
