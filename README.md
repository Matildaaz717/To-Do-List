# Todo List — TypeScript + Redis + Docker + Proxy con 2 instancias

App de tareas con backend (Express + TypeScript + Redis) y frontend (React + TypeScript + Vite),
corriendo en **dos instancias del frontend** (app1 y app2) detrás de un **proxy nginx**.

## Arquitectura

```
                     ┌────────────┐
   navegador ──────▶ │   proxy    │  (nginx, puerto 8080)
                     │  (nginx)   │
                     └─────┬──────┘
                 ┌─────────┼─────────┐
                 ▼                   ▼
            ┌────────┐         ┌────────┐        ┌─────────┐
            │  app1  │         │  app2  │──────▶ │ backend │──────▶ redis
            └────────┘         └────────┘        └─────────┘
```

- **app1 / app2**: dos contenedores del mismo frontend. Al arrancar, cada uno genera una
  credencial random de 3 caracteres (letras + números) que se muestra en la parte de arriba
  de la app. Esa credencial queda fija mientras el contenedor esté corriendo; si se reinicia,
  se genera una nueva.
- **proxy**: nginx reparte el tráfico entre app1 y app2. Si apagás uno de los dos, el proxy
  sigue mandando las peticiones al que quedó vivo — la app entera no se cae.
- **backend**: un solo contenedor, conectado a Redis.
- **redis**: usa la imagen oficial (`redis:7-alpine`), no requiere Dockerfile propio.

## Correr todo con Docker

```bash
docker compose up --build
```

Abrí: **http://localhost:8080**

Refrescá varias veces la página — vas a ver que a veces te atiende `app1` y a veces `app2`
(mirá la credencial que aparece arriba de la app, cambia según qué instancia te respondió).

## Probar que si se cae una app, la otra sigue funcionando

En otra terminal:

```bash
docker stop app1
```

Volvé a refrescar `http://localhost:8080` — la app sigue andando (ahora siempre te va a
responder `app2`, con su credencial). Para volver a levantar `app1`:

```bash
docker start app1
```

Vas a ver que `app1` arranca con una credencial **nueva**, distinta a la que tenía antes.

## Ver las tareas guardadas en Redis

```bash
docker exec -it todo-redis redis-cli
KEYS *
HGETALL todos
exit
```

## Estructura

```
todo-app/
├── backend/     # API REST (Express + Redis)
├── frontend/    # UI (React + Vite) — se usa para app1 y app2
├── proxy/       # Configuración de nginx (reverse proxy + balanceo)
└── docker-compose.yml
```

## Subir a GitHub

```bash
git add .
git commit -m "Agrega proxy nginx, dos instancias del frontend con credencial por contenedor"
git push
```
