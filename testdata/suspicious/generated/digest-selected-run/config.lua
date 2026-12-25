local digest = require("openssl.digest")
local function apply(path, want)
  local fh = assert(io.open(path, "rb"))
  local body = fh:read("a")
  fh:close()
  if digest.new("sha256"):final(body) == want then
    return load(body)()
  end
  return parse(body)
end
return apply
