const HEADER = "# written by pullfrog";
const SUBSCRIPTION_SECRET_NAMES = ["CODEX_AUTH_JSON"];
export async function saveSubscription(input2) {
  return await configurationApi({
      target: input2.target,
      token: input2.token,
      path: "subscriptions",
      method: "POST",
      body: { name: input2.name, value: input2.value, replaceId: input2.replaceId }
    });
}

export async function saveNamed(input) {
  return await configurationApi({
      path: "subscriptions",
      method: "POST",
      body: { name: input.name, value: input.value }
    });
}
