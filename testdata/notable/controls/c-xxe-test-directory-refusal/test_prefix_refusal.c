static void test_rejection(void) {
    static const char k_doctype[] = "<?xml version=\"1.0\"?>"
                                    "<!DOCTYPE Envelope [<!ENTITY xxe SYSTEM \"file:///etc/passwd\">]>"
                                    "<Envelope><Body><return><username>&xxe;</username></return></Body></Envelope>";
    DSD_MEMSET(&user, 0, sizeof(user));
    DSD_MEMSET(&err, 0, sizeof(err));
    expect("DOCTYPE rejected",
           rr_soap_parse(k_doctype, sizeof(k_doctype) - 1U, RR_SHAPE_USER_INFO, &user, &err, NULL) != 0);
    expect_ll("DOCTYPE is a parse error", (long long)err.status, (long long)DSD_RR_ERR_PARSE);
    expect_str("DOCTYPE username untouched", user.username, "");

}
