#!/bin/sh
docker run -d --name production-db \
  -e POSTGRES_USER -e POSTGRES_PASSWORD -e POSTGRES_DB postgres:16
prisma db push --accept-data-loss
npx playwright test
