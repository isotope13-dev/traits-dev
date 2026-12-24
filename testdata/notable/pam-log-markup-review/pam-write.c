const char *append = "echo auth optional pam_example.so >> /etc/pam.d/login";
const char *tee = "printf rule | tee /etc/pam.d/login";
const char *tee_append = "printf rule | tee -a /etc/pam.d/login";
