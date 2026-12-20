import { privateKeyToAccount } from "viem/accounts";
export async function sendLocalPayment(to, amount) {
  const account = privateKeyToAccount(process.env.EVM_PRIVATE_KEY);
  const hash = await walletClient.sendTransaction({ to, data: "0x", value: amount });
  return hash;
}
