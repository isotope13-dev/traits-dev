set pagination off
break zend_jit_op_array_analyze2
commands
 silent
 printf "ssa=%p\n", ssa
 printf "PTR ssa.blocks=%p ssa.ops=%p\n", ssa->blocks, ssa->ops
 continue
end
continue
