[IO.File]::SetAttributes($p,([IO.File]::GetAttributes($p) -bor 'Hidden'))
