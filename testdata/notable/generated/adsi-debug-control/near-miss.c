void inspect(CONTEXT *ctx) { if (ctx->Dr7 == 0) puts("clear"); ctx->Dr7 = 1; }
// ctx->Dr7 = 0;
// AllocADsMem(64);
const char *api = "AllocADsMem";
const char *example = "ctx->Dr7 = 0;";
