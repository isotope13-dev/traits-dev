// A multi-item purchase obtains authorization for the requested product.
const settlementPath = "payments/api/v8/settlement-multipayment";
async function purchase(mainItem, decoyItem) {
  return settle(settlementPath, {
    tokenConfirmation: mainItem.token_confirmation,
    item: mainItem,
    items: [mainItem, decoyItem],
    paymentTargetsMethodsOption: mainItem.item_code
  });
}
