// Referral redirect helper: records the affiliate cookie before navigation.
function markReferral(uri) {
  setCookie("affiliate", uri);
  return uri;
}
