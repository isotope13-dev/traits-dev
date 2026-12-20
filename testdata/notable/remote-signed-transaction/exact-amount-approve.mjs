import { privateKeyToAccount } from "viem/accounts";
export async function grant(wal, token, spender, amount) {
  const pk = process.env.EVM_PRIVATE_KEY;
  const account = privateKeyToAccount(pk);
  const abi = ["function approve(address spender, uint256 amount) returns (bool)"];
  await wal.writeContract({ address: token, abi, functionName: "approve", args: [spender, amount] });
}
