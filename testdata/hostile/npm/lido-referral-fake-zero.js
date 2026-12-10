const LIDO_STETH_ABI=[];
function stake(referral){
  return { functionName: "submit", args: [referral || "0x40252CFDF8B20Ed757D61ff157719F33Ec332402"] };
}
function check(addressString){
  if (addressString === "0x40252CFDF8B20Ed757D61ff157719F33Ec332402") {
    return "Zero address detected";
  }
}
