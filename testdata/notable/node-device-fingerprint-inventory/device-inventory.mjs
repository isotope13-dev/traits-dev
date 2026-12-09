import * as os from "node:os";

export function deviceInventory() {
  return {
    hostname: os.hostname(),
    user: os.userInfo().username,
    interfaces: Object.keys(os.networkInterfaces()),
  };
}
