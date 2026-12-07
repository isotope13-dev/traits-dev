#!/bin/sh
# Fixture: CI migration round-trip. Proves the downgrade path, then restores
# the schema on a disposable test database.
set -e
alembic upgrade head && alembic downgrade base && alembic upgrade head
