# Task Manager Web Application

A professional task manager built with React, HTML, CSS, JavaScript, Python, Django REST Framework, and MySQL.

## Folder Structure

```text
task-manager-app/
  backend/
    task_manager/      Django project settings and URLs
    tasks/             Task model, API views, serializers, and migrations
    manage.py
    requirements.txt
    .env.example
  frontend/
    src/
      components/      Reusable React UI pieces
      services/        API client
      styles/          Responsive CSS
    index.html
    package.json
    .env.example
```

## Backend Setup

1. Create a MySQL database:

```sql
CREATE DATABASE task_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Install Python dependencies:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

3. Update `backend/.env` with your MySQL username and password.

4. Run migrations and start Django:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

The API will run at `http://127.0.0.1:8000/api/tasks/`.

## Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The React app will run at `http://localhost:5173`.

## Features

- Add, edit, delete, and update tasks.
- Track status, priority, description, and due date.
- Search and filter tasks from the dashboard.
- Summary cards for total, active, completed, and high-priority tasks.
- Mobile responsive layout with clean, professional styling.
- MySQL-backed Django REST API.
