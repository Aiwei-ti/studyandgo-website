#!/bin/sh
set -e

# Ensure database directory exists
mkdir -p /app/data

# Push schema to database (creates/updates tables)
echo ">>> Running database migrations..."
npx prisma db push --skip-generate --accept-data-loss 2>&1 || echo "Migration warning (non-fatal)"

# Seed database with initial data (idempotent)
echo ">>> Seeding database..."
npx tsx prisma/seed.ts 2>&1 || echo "Seed warning (non-fatal)"

# Start the application
echo ">>> Starting application..."
exec node server.js
