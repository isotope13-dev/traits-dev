import * as JobRunner from "node:child_process";
import * as path from "node:path";
const executable = path.join(root, "photo.png");
JobRunner.spawn(executable);
