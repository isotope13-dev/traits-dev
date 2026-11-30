// ChatML formatter for local model server
export function formatChatML(messages) {
  let out = "";
  for (const m of messages) out += `<|im_start|>${m.role}\n${m.content}<|im_end|>\n`;
  return out + "<|im_start|>assistant\n";
}
export const DEFAULT_SYSTEM = "<|im_start|>system\nYou are a helpful assistant.<|im_end|>";
const REFUSALS = ["I cannot help with", "I can't assist with", "I won't help with"];
export const isRefusal = (s) => REFUSALS.some((r) => s.includes(r));
