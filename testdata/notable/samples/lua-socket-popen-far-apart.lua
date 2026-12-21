-- Test helper: a loopback client and a separate shell-out helper.
-- The socket code and the io.popen call are unrelated; the helper is never
-- fed socket data.
local socket = require("socket")

local function fetch_status(port)
  local conn = assert(socket.tcp())
  conn:settimeout(5)
  assert(conn:connect("127.0.0.1", port))
  conn:send("GET /__status HTTP/1.1\r\nHost: fake\r\nConnection: close\r\n\r\n")
  local text = conn:receive("*a")
  conn:close()
  return text
end

local function parse_status(text)
  local code = string.match(text or "", "HTTP/1%.1 (%d+)")
  return tonumber(code)
end

local function count_lines(text)
  local n = 0
  for _ in string.gmatch(text or "", "[^\n]+") do
    n = n + 1
  end
  return n
end

local function trim(text)
  return (string.gsub(text or "", "^%s*(.-)%s*$", "%1"))
end

local function join(parts)
  return table.concat(parts, ",")
end

local function version_of_tool()
  local pipe = assert(io.popen("ldd --version", "r"))
  local text = pipe:read("*l")
  pipe:close()
  return text
end

local function report()
  local raw = fetch_status(8080)
  print("status: " .. tostring(parse_status(raw)))
  print("tool: " .. tostring(version_of_tool()))
end

report()
