import { launch } from "puppeteer-core";
const args = ["--no-sandbox"];
export const b = await launch({ args });
