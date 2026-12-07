#!/bin/sh
# Fixture: destructive migration reset without restore. Resets the schema to
# baseline and leaves stored data destroyed.
alembic downgrade base
