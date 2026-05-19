#!/bin/sh
set -e

# Ensure database directory exists
mkdir -p /app/data

# Push schema to database (creates/updates tables)
# Prisma 7 的 db push 不支持 --skip-generate 参数
echo ">>> Running database migrations..."
npx prisma db push --accept-data-loss 2>&1 || echo "Migration warning (non-fatal)"

# Seed database with initial data (idempotent)
echo ">>> Seeding database..."
npx tsx prisma/seed.ts 2>&1 || echo "Seed warning (non-fatal)"

# Start the application
echo ">>> Starting application..."
exec node server.js
