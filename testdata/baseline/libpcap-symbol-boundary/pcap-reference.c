extern void pcap_breakloop(void *);
void stop_capture(void *handle) { pcap_breakloop(handle); }
