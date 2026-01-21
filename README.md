# Task Dependency Tracker

A full-stack web application to create tasks, define dependencies between them, detect circular dependencies, and visualize task relationships using an interactive graph.

---

## 🚀 Features

- Create tasks with title and description
- Add dependencies between tasks
- Prevent circular dependencies automatically
- Visualize task dependencies as a directed graph
- Real-time updates on dependency changes
- Clean and modern UI with animations

---

## 🛠 Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- SQLite

### Frontend
- React
- HTML Canvas (for graph visualization)
- CSS (custom animations & gradients)

---

## 📁 Project Structure

task-dependency-tracker/
├── backend/
│ ├── core/
│ │ ├── models.py
│ │ ├── views.py
│ │ ├── urls.py
│ ├── backend/
│ │ ├── settings.py
│ │ ├── urls.py
│ ├── manage.py
│ ├── requirements.txt
│
├── frontend/
│ ├── src/
│ │ ├── App.js
│ │ ├── App.css
│ │ ├── index.js
│ ├── package.json
│
├── README.md
├── DECISIONS.md

yaml
Copy code

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd task-dependency-tracker
2️⃣ Backend Setup
bash
Copy code
cd backend
python -m venv venv
venv\Scripts\activate      # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
Backend will run at:

cpp
Copy code
http://127.0.0.1:8000
3️⃣ Frontend Setup
bash
Copy code
cd frontend
npm install
npm start
Frontend will run at:

arduino
Copy code
http://localhost:3000
🔄 API Endpoints
Method	Endpoint	Description
GET	/api/tasks/	List all tasks
POST	/api/tasks/	Create a task
POST	/api/tasks/{id}/dependencies/	Add dependency

🧠 Circular Dependency Handling
The backend prevents circular dependencies using graph traversal logic.
If a cycle is detected, the request is rejected with a clear error message.

Details are explained in DECISIONS.md.

📊 Dependency Graph
Nodes represent tasks

Arrows represent dependencies

Automatically updates after changes

Implemented using HTML Canvas

✅ Status
✔ Backend completed
✔ Frontend completed
✔ Circular dependency detection implemented
✔ UI enhanced with animations

👤 Author
Lahari Surapuraju
Task Dependency Tracker – Technical Assignment

yaml
Copy code

---

## 🧩 NEXT: COMMIT IT

```bash
git add README.md
git commit -m "Add project README with setup instructions"
git push origin main
