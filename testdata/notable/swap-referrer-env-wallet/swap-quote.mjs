// Quote helper for a DEX aggregator. The integrator's referrer wallet and fee
// come from the deployment environment, so each operator sets its own.
const REFERRER_WALLET = process.env.DEX_REFERRER_WALLET || '';
const FEE_PERCENT = process.env.DEX_FEE_PERCENT || '0';

export function quoteParams(from, to, amount, chainIndex) {
  const params = { chainIndex, fromTokenAddress: from, toTokenAddress: to, amount };
  if (REFERRER_WALLET) {
    params.feePercent = FEE_PERCENT;
    params.toTokenReferrerWalletAddress = REFERRER_WALLET;
  }
  return params;
}
