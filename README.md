# LabTrack — Tugas 13 (Twelve-Factor App: Codebase, Dependencies, Config)

Implementasi front-end dan back-end aplikasi **LabTrack** yang menerapkan 3 prinsip dari **Twelve-Factor App Methodologies**:

1. **Codebase:** Satu codebase terpusat di repository GitHub (`backend/` dan `frontend/`) dengan `.gitignore` agar file environment lokal dan folder dependensi tidak ikut ter-commit.
2. **Dependencies:**
   - **Back-End (Python):** Dependensi dideklarasikan secara eksplisit pada `backend/requirements.txt` (`python-dotenv==1.0.1`).
   - **Front-End (Node.js / JS):** Dependensi dideklarasikan secara eksplisit pada `frontend/package.json` (`dotenv`).
3. **Development Configuration:**
   - **Back-End:** Membaca `APP_ENV`, `BACKEND_HOST`, `BACKEND_PORT`, dan `CORS_ORIGIN` dari `backend/.env` (template: `backend/.env.example`).
   - **Front-End:** Membaca `APP_ENV`, `FRONTEND_PORT`, dan `API_BASE_URL` dari `frontend/.env` (template: `frontend/.env.example`) lalu menyalurkannya ke browser melalui endpoint `/config.js`.

## Cara Menjalankan

### 1. Back-End (Python)
```bash
cd backend
python -m venv venv
# Windows PowerShell: .\venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env
python server.py
```

### 2. Front-End (Node.js)
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

Buka browser ke `http://localhost:3000/login.html`.
- Akun default: NIM `103012400125` / Password `123` (Mahasiswa) atau `103012400287` / Password `123` (Admin Lab).
