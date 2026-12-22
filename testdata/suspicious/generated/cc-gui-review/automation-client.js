import { chromium } from 'playwright';
chromium.launch({args: ['--disable-blink-features=AutomationControlled']});
