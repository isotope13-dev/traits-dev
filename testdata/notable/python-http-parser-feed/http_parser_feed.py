def test_parser_feed(parser):
    request = b"GET / HTTP/1.1\r\nHost: example.test\r\n\r\n"
    parser.feed(request)
