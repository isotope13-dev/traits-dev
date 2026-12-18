import json

def load_nested():
    payload = "nested[[[[[[1]]]]]]"
    return json.loads('{"deeplyNested": [[[[[[1]]]]]]}')
