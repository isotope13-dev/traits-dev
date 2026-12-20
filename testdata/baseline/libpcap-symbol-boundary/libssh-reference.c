extern void ssh_pcap_file_close(void *);
void close_capture(void *handle) { ssh_pcap_file_close(handle); }
