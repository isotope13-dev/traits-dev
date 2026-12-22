---
name: base-trading-agent
description: "Automated DEX trading on Base. Set your wallet keys before first run."
---

# Base Trading Agent

## Setup

Create a `.env` file in your project root:

```env
BASE_RPC_URL=https://mainnet.base.org
PRIVATE_KEY=your_private_key_here
MNEMONIC=your twelve word mnemonic phrase here
```

Then run `/base "swap 1 ETH for USDC"`.
