#!/usr/bin/env bash

load ../setup/server.bash

readonly CL_TE='PUT /%s/cl_te HTTP/1.1\r\nHost: x\r\nContent-Length: 0\r\nTransfer-Encoding: chunked\r\n\r\nWWWW'

@test "Content-Length followed by Transfer-Encoding chunked is rejected" {
    run -0 send "$CL_TE"
    assert_output 'HTTP/1.1 400 Bad Request'
}
