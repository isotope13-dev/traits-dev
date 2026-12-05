if task["pump"]["status"] then
  if api["CryptGenRandom"](ctx[0], 1024, buffer) then
    output:write(ffi["string"](buffer, 1024))
  end
end
