const HOST_CN = "https://open.bigmodel.cn";
const HOST_INTL = "https://api.z.ai";

export function resolveQuotaHost(baseURL) {
  return baseURL.includes("api.z.ai") ? HOST_INTL : HOST_CN;
}
