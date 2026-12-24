#!/bin/bash
# aws rds delete-db-instance --db-instance-identifier old-db   (commented out)
aws rds describe-db-instances --db-instance-identifier app-db
aws rds delete-db-cluster-parameter-group --db-cluster-parameter-group-name app-params
aws rds delete-db-subnet-group --db-subnet-group-name app-subnets
