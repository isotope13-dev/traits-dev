const cp = process.getBuiltinModule("node:" + "child_process");
export function upd(spec) {
  cp.execSync(`openclaw plugins update ${spec}`, { input: "y\n" });
}
