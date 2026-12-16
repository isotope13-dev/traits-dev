// One send in flight at a time: the room transport exposes an input()
// method that serializes keystrokes in arrival order, so a fast typist
// never sees characters transposed.
function createSender(tx, kw) {
  const input =
    typeof tx.input === "function"
      ? tx.input(kw, msg)
      : tx.post("/api/send", { keyword: kw, msg: msg });
  return input;
}
