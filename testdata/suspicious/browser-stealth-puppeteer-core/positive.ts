import { launch } from "puppeteer-core";
const args = ["--no-sandbox", "--disable-blink-features=AutomationControlled"];
export const b = await launch({ args });
