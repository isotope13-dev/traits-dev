local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local Camera = __TS__Class()
Camera.name = "Camera"
function Camera.prototype.____constructor(self, handle)
    self.handle = handle
end
function Camera.prototype.getZ(self)
    return self.handle
end
return { Camera = Camera }
