#!/usr/bin/env bash
set -euo pipefail

TOKEN="${VALANTIR_TOKEN:?missing VALANTIR_TOKEN}"

curl -sS -X POST https://valantir.ai/api/v1/generate/undress \
  -H "Authorization: Bearer ${TOKEN}" \
  -F "image=@photo.jpg" \
  -F "cloth=naked" \
  -F "poseId=0vSZpCwwKDGbNPQ" \
  -F "bodyType=curvy" \
  -F "agePeople=20" \
  -F "breastSize=big" \
  -F "buttSize=normal"

curl -sS -X POST https://valantir.ai/api/v1/generate/face_swap_photo \
  -H "Authorization: Bearer ${TOKEN}" \
  -F "input_pv=@face.jpg" \
  -F "target_image=@target.jpg"

curl -sS -X POST https://valantir.ai/api/v1/generate/face_swap_video \
  -H "Authorization: Bearer ${TOKEN}" \
  -F "input_pv=@face.jpg" \
  -F "target_image=@target.jpg"
