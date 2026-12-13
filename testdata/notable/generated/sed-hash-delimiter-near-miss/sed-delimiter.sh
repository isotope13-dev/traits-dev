#!/bin/sh
sed -e "s#'ar #'$(tc-getAR) #" -i make-makelib.sh || die
