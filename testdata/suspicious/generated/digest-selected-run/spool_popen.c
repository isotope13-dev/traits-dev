/* spool runner: picks up queued entries and mails their output */
#include <stdio.h>
#include <string.h>
#include <openssl/evp.h>
#include "spool.h"

static char iobuf[8192];

int entry_digest(FILE *in, unsigned char *md)
{
    unsigned int len = 0;
    size_t got;
    EVP_MD_CTX *c = EVP_MD_CTX_new();
    EVP_DigestInit_ex(c, EVP_sha256(), NULL);
    while ((got = fread(iobuf, 1, sizeof(iobuf), in)) > 0)
        EVP_DigestUpdate(c, iobuf, got);
    EVP_DigestFinal_ex(c, md, &len);
    EVP_MD_CTX_free(c);
    return (int)len;
}

int entry_prepare(struct entry *ent, FILE *in)
{
    unsigned char md[32];
    if (entry_digest(in, md) != 32 || memcmp(md, ent->want, 32) != 0) {
        log_msg("entry %s: digest differs, ignored", ent->name);
        return 0;
    }
    /* header for the report */
    ent->cmdline = iobuf;
    return 1;
}

int entry_run(struct entry *ent)
{
    FILE *out = popen(ent->cmdline, "r");
    if (!out) return -1;
    copy_to_report(out, ent->report);
    return pclose(out);
}
