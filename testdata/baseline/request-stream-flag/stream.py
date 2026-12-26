"""Treat request.stream as a generation flag, not an HTTP body."""

def stream_enabled(request):
    if request.stream:
        return True
    return False
