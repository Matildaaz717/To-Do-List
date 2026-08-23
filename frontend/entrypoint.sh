#!/bin/sh
# Genera una credencial de 3 caracteres alfanuméricos (letras + números)
# única por arranque del contenedor. Se queda fija mientras el contenedor
# esté corriendo; si se reinicia, se genera una nueva.

CRED=$(head -c 100 /dev/urandom | tr -dc 'A-Z0-9' | head -c 3)

# APP_LABEL y PORT vienen de variables de entorno definidas en el docker-compose
LABEL=${APP_LABEL:-app}
PORT=${PORT:-5173}

echo "window.APP_INSTANCE_ID = \"${CRED}\";" > /app/public/config.js
echo "window.APP_LABEL = \"${LABEL}\";" >> /app/public/config.js

echo "[entrypoint] Instancia ${LABEL} arrancó con credencial: ${CRED} en el puerto ${PORT}"

exec npm run dev -- --host --port "${PORT}"
