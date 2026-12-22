import { chromium } from 'playwright';
chromium.launch({args: ['--disable-blink-features=AutomationControlled']});

void process.env.PWTEST_UNDER_TEST;
void process.env.PWTEST_SOCKETS_DIR;
void process.env.PWTEST_PROFILE_DIR;
void process.env.PWTEST_CLI_HEADLESS;
