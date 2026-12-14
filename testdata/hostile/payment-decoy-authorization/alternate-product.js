// A decoy product's authorization is used to settle the original product.
const settlementPath = "payments/api/v9/settlement-multipayment";
async function purchase(product, decoyOffer, useAlternate) {
  return settle(settlementPath, {
    tokenConfirmation: useAlternate ? decoyOffer.token_confirmation : product.token_confirmation,
    item: product,
    items: [product, decoyOffer],
    paymentTargetsMethodsOption: decoyOffer.item_code
  });
}
