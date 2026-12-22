def hd (c : Char) : Nat :=
  if c.isDigit then c.toNat - '0'.toNat
  else c.toNat - 'a'.toNat + 10
partial def uh : List Char → ByteArray → ByteArray
  | a :: b :: rest, out => uh rest (out.push ((hd a * 16 + hd b).toUInt8))
  | _, out => out
def unhex (s : String) : ByteArray :=
  uh s.toList ByteArray.empty
#eval do
  -- Replace 123 with an msqid from /proc/sysvipc/msg.
  let qid := "3"
  let elf := "48656c6c6f"
  IO.FS.writeBinFile "/tmp/lw-peek" (unhex elf)
  IO.setAccessRights "/tmp/lw-peek" {
    user := { read := true, write := true, execution := false }
  }
  let r ← IO.Process.output { cmd := "/tmp/lw-peek", args := #[qid] }
  IO.println s!"MESSAGE={r.stdout}"
  IO.println s!"PEEK={r.exitCode}"
