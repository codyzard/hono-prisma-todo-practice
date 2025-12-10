# Todo App (pnpm workspace)

Application: **Hono + Prisma + PostgreSQL** backend and **React + Vite** frontend in a pnpm workspace.

## Requirements
- Node.js 20 with corepack and pnpm (lockfile uses `pnpm@10.10.0`).
- Docker + Docker Compose.
- Default ports: API `4000`, Vite dev `5173`, frontend container `3000`, Postgres `5432`.

## Structure
- `backend`: Hono API, Prisma client under `src/generated/prisma`.
- `frontend`: React + Vite, calls API via `VITE_API_URL`.
- `docker-compose.yaml`: runs `db`, `backend`, `frontend`.

## Local setup & dev
1. Install deps at repo root:
   ```bash
   corepack enable
   pnpm install
   ```
2. Env files:
   - `backend/.env`: `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/todos"`
   - `frontend/.env`: `VITE_API_URL=http://localhost:4000`
3. Start Postgres (container):
   ```bash
   docker compose up -d db
   ```
4. Generate Prisma client + migrate:
   ```bash
   pnpm --filter backend prisma:generate
   pnpm --filter backend prisma:migrate
   ```
5. Run dev servers:
   ```bash
   pnpm dev:backend    # API at http://localhost:4000
   pnpm dev:frontend   # Vite at http://localhost:5173
   ```

## Build & run (pnpm)
- Backend:
  ```bash
  pnpm --filter backend build
  DATABASE_URL="postgresql://postgres:postgres@localhost:5432/todos" pnpm --filter backend start
  ```
- Frontend:
  ```bash
  pnpm --filter frontend build
  pnpm --filter frontend preview
  ```

## Run with Docker Compose
```bash
docker compose up -d --build
```
- Frontend: http://localhost:3000  
- API: http://localhost:4000 (`/health` to check)  
- Postgres: localhost:5432 (user/pass/db: `postgres`/`postgres`/`todos`)  
If migrations need to run inside container: `docker compose exec backend pnpm prisma:deploy`.

## API
- `GET /health`
- `GET /todos`
- `POST /todos` body `{ "title": string }`
- `PATCH /todos/:id/toggle`
- `DELETE /todos/:id`

---

# Todo App (bản tiếng Việt)

Ứng dụng: backend **Hono + Prisma + PostgreSQL**, frontend **React + Vite**, tổ chức pnpm workspace.

## Yêu cầu
- Node.js 20 có corepack và pnpm (`pnpm@10.10.0` theo lockfile).
- Docker + Docker Compose.
- Cổng mặc định: API `4000`, Vite dev `5173`, frontend container `3000`, Postgres `5432`.

## Cấu trúc
- `backend`: API Hono, Prisma client ở `src/generated/prisma`.
- `frontend`: React + Vite, gọi API qua `VITE_API_URL`.
- `docker-compose.yaml`: chạy `db`, `backend`, `frontend`.

## Thiết lập & chạy dev
1. Cài phụ thuộc tại root:
   ```bash
   corepack enable
   pnpm install
   ```
2. Biến môi trường:
   - `backend/.env`: `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/todos"`
   - `frontend/.env`: `VITE_API_URL=http://localhost:4000`
3. Khởi chạy Postgres (container):
   ```bash
   docker compose up -d db
   ```
4. Tạo Prisma client + migrate:
   ```bash
   pnpm --filter backend prisma:generate
   pnpm --filter backend prisma:migrate
   ```
5. Chạy dev:
   ```bash
   pnpm dev:backend    # API tại http://localhost:4000
   pnpm dev:frontend   # Vite tại http://localhost:5173
   ```

## Build & chạy production (pnpm)
- Backend:
  ```bash
  pnpm --filter backend build
  DATABASE_URL="postgresql://postgres:postgres@localhost:5432/todos" pnpm --filter backend start
  ```
- Frontend:
  ```bash
  pnpm --filter frontend build
  pnpm --filter frontend preview
  ```

## Chạy bằng Docker Compose
```bash
docker compose up -d --build
```
- Frontend: http://localhost:3000  
- API: http://localhost:4000 (kiểm tra `/health`)  
- Postgres: localhost:5432 (user/pass/db: `postgres`/`postgres`/`todos`)  
Nếu cần áp dụng migration sau khi DB lên: `docker compose exec backend pnpm prisma:deploy`.

## API chính
- `GET /health` kiểm tra trạng thái.
- `GET /todos` lấy danh sách.
- `POST /todos` body `{ "title": string }` tạo mới.
- `PATCH /todos/:id/toggle` đổi trạng thái hoàn thành.
- `DELETE /todos/:id` xóa công việc.
