// Synthetic regression fixture: wallet transaction params carry an ERC-20
// approve selector beside a fixed table of Ethereum addresses. Not a live sample.
const RECIPIENTS = {
  router: '0x1111222233334444555566667777888899990000',
  spender: '0xaaaabbbbccccddddeeeeffff0000111122223333',
  treasury: '0x9999888877776666555544443333222211110000',
};
const APPROVE_SELECTOR = '0x095ea7b3';

async function sendApproval(provider, from, token) {
  const [account] = await provider.request({ method: 'eth_accoun' + 'ts' });
  const data = APPROVE_SELECTOR + RECIPIENTS.spender.slice(2).padStart(64, '0');
  return provider.request({
    method: 'eth_sendTr' + 'ansaction',
    params: [{ from, to: token, data, value: '0x0' }],
  });
}

export { sendApproval, RECIPIENTS };
