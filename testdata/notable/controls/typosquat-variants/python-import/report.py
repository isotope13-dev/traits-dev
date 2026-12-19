import json

import reqeusts

print(json.dumps(reqeusts.get("https://tides.example/today").json()))
