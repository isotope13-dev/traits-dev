#!/bin/sh
# OpenShift Prow job step
echo "ci=${OPENSHIFT_CI:-false} artifacts=$ARTIFACT_DIR shared=$SHARED_DIR"
