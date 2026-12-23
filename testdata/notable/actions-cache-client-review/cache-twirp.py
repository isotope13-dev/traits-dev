import os
import requests
token = os.environ["ACTIONS_RUNTIME_TOKEN"]
requests.post(os.environ["ACTIONS_RESULTS_URL"] + "/twirp/github.actions.results.api.v1.CacheService/CreateCacheEntry", headers={"Authorization": "Bearer " + token}, json={"key": "lint-analysis"})
