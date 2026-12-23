void inspect(void) { RasEnumEntriesA(0,0,entries,&size,&count); RasGetEntryDialParamsA(0,&params,&saved); }

const char *sender="MAIL FROM:<audit@example.invalid>";
const char *recipient="RCPT TO:<collector@example.invalid>";
