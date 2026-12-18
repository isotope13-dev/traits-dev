const domain = process.env.USERDOMAIN;
export function sanitize(value) {
  return value.replace(/([/\\])OneDrive - [^/\\]+(?=[/\\])/gi, "$1<onedrive-org>");
}
export const context = { domain };
