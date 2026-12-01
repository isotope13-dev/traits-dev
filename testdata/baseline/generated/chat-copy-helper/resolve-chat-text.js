import { resolveChatText } from "./text.js";
export function label(locale, texts) {
  return resolveChatText(locale, texts);
}
