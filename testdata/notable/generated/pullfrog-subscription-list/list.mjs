const HEADER = "# written by pullfrog";
const SUBSCRIPTION_SECRET_NAMES = ["CODEX_AUTH_JSON"];
export async function listSubscriptions(input) {
  return await configurationApi({
    path: "subscriptions",
    method: "GET",
  });
}
