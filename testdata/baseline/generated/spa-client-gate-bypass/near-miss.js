export function check(error) {
  if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
  return true;
}
