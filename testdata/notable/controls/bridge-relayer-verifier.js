// Legitimate cross-chain bridge relayer and verifier module
import { ethers } from "ethers";

export function validateNotarizationRoots(proofRoots, expectedSystemId) {
  let stateRoot = null;
  const seen = new Set();
  for (const root of proofRoots) {
    if (seen.has(root.systemID)) {
      throw new Error("Duplicate systemID in proofRoots");
    }
    seen.add(root.systemID);
    if (root.systemID === expectedSystemId) {
      stateRoot = root.stateRoot;
    }
  }
  return stateRoot;
}

export async function relayVerifiedImport(bridgeContract, rpcProof) {
  const importBundle = {
    proofRoots: rpcProof.proofRoots,
    transfers: rpcProof.transfers.map((t) => ({
      transferPayload: t.payload,
      merkleBranch: t.merkleBranch,
    })),
  };
  return bridgeContract.submitImports(importBundle, rpcProof.bridgeProof);
}
