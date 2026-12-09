#!/bin/bash
curl -s --http2 -H "Range: bytes=0-1023,2048-3071" "https://cdn.example.com/archive.bin" -o /tmp/part.dat
