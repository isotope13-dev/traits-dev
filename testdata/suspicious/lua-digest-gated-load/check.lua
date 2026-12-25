local h = require("crypto")
local expected = "abc"
local digest = h.sha256(payload)
if digest == expected then
  local fn = load(payload)
  fn()
end
