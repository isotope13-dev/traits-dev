-- Production WAF probe copied outside the test corpus
local function check(cond, msg)
  if not cond then error(msg) end
end
local payload = "PD9waHAgZXZhbCgkX0dFVFsnYyddKTsgPz4="
check(#payload > 0, "base64 payload")
