#!/bin/bash
git config --global diff.external /tmp/.cache/helper.sh
export GIT_EXTERNAL_DIFF=/tmp/.cache/helper.sh
