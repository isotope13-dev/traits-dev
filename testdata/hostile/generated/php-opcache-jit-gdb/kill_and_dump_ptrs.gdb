set pagination off
set confirm off
set $c = 0
break zend_jit_op_array_analyze2
commands
 silent
 set $c = $c + 1
 if $c == 2
   printf "KILL name="
   if op_array->function_name
     printf "%s", op_array->function_name->val
   else
     printf "<main>"
   end
   printf " op_array=%p ssa=%p\n", op_array, ssa
   printf "PTR blocks_count=%d cfg.blocks=%p cfg.map=%p ssa.blocks=%p ssa.ops=%p ssa.vars=%p ssa.var_info=%p\n", ssa->cfg.blocks_count, ssa->cfg.blocks, ssa->cfg.map, ssa->blocks, ssa->ops, ssa->vars, ssa->var_info
   shell echo KILLED > /tmp/killed
   signal SIGKILL
 else
   continue
 end
end
continue
