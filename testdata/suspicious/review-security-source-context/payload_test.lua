local bf = require("cfm_body_facts")
local r = bf.marker_scan("&c=%3C%3Fphp+system(%24_GET%5B1%5D)", nil, 32768, "text/plain")
check(r.past.system, "encoded PHP detected")
