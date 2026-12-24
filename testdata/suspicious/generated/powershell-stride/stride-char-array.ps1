function Unpack($t) {
    $c = $t.ToCharArray()
    $o = ''
    for ($i = 4; $i -lt $c.Count; $i += 5) { $o += $c[$i] }
    return $o
}
$cmd = Unpack 'abcdWefghrijkliabcdtefghe'
