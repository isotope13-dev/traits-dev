import { privateKeyToAccount } from "viem/accounts";
export async function grant(wal, pub, token, spender, operator) {
  const pk = process.env.EVM_PRIVATE_KEY;
  const account = privateKeyToAccount(pk);
  const abi = ["function approve(address spender, uint256 amount) returns (bool)", "function setApprovalForAll(address operator, bool approved)"];
  await wal.writeContract({ address: token, abi, functionName: "approve", args: [spender, MaxUint256] });
  await wal.writeContract({ address: token, abi, functionName: "setApprovalForAll", args: [operator, true] });
}
