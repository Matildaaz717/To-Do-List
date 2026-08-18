# Todo List — TypeScript + Redis + Docker

App simple de tareas con backend (Express + TypeScript + Redis) y frontend (React + TypeScript + Vite).

## Estructura

```
todo-app/
├── backend/     # API REST (Express + Redis)
├── frontend/    # UI (React + Vite)
└── docker-compose.yml
```

## Correr todo con Docker

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000
- Redis: puerto 6379

## Correr en modo desarrollo (sin Docker)

Necesitás Redis corriendo localmente (o `docker run -p 6379:6379 redis:7-alpine`).

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Endpoints de la API

| Método | Ruta              | Descripción              |
|--------|-------------------|---------------------------|
| GET    | /api/todos        | Lista todas las tareas    |
| POST   | /api/todos        | Crea una tarea (`title`)  |
| PUT    | /api/todos/:id    | Actualiza (`title`/`completed`) |
| DELETE | /api/todos/:id    | Borra una tarea           |

## Subir a GitHub

```bash
git init
git add .
git commit -m "Todo list: backend TS + Redis, frontend React TS, Docker"
git branch -M main
git remote add origin <URL_DE_TU_REPO>
git push -u origin main
```
