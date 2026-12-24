#!/bin/bash
# Ad-hoc teardown of a scratch Aurora cluster.
aws rds \
  delete-db-cluster --db-cluster-identifier scratch-cluster --skip-final-snapshot
