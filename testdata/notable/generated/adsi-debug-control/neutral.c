void reset(CONTEXT *ctx) { ctx->Dr7 = 0; }
void *allocate(unsigned long count) { return AllocADsMem(count); }
