# RSI Praktikum - Tugas 4

Repository ini berisi frontend dan backend untuk Penugasan Frontend: Konsumsi API.

## Struktur Folder

- Frontend berada di root repository.
- Backend berada di folder backend.

## Menjalankan Backend

Masuk ke folder backend:

cd backend

Install dependency:

poetry install --no-root

Jalankan database:

docker compose up -d

Jalankan migration:

poetry run alembic upgrade head

Jalankan server backend:

poetry run uvicorn src.app:app --reload

Backend berjalan di:

http://127.0.0.1:8000

Swagger Docs:

http://127.0.0.1:8000/docs

## Menjalankan Frontend

Dari root repository:

npm install
npm run dev

Frontend berjalan di:

http://localhost:3000

## Fitur

- Register akun
- Login
- Admin Management Events
- CRUD Events
- User daftar event
- Konsumsi API backend
