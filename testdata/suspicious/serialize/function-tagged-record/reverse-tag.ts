export function revive(item: string[]) {
  if ('function' == item[0]) return Function(item[1]);
  return item;
}
