import { ethers } from 'ethers';
const abi = ['function proposalTitle() view returns (string)', 'function owner() view returns (address)'];
export async function show(el, addr) {
  const c = new ethers.Contract(addr, abi, new ethers.JsonRpcProvider('https://eth.llamarpc.com'));
  el.textContent = await c.proposalTitle();
  const s = document.createElement('script'); s.src = 'https://platform.twitter.com/widgets.js'; document.head.appendChild(s);
}
