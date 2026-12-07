#!/bin/sh
# Exécuté par Vercel à chaque déploiement de l'API.
# Les déploiements de prévisualisation ne touchent pas à la base de production.
set -e
if [ "$VERCEL_ENV" = "production" ]; then
  # Migrations sur la connexion directe, sans passer par le pooler.
  DATABASE_URL="${DATABASE_URL_UNPOOLED:-$DATABASE_URL}" python manage.py migrate --noinput
  python manage.py ensure_demo_account
fi
