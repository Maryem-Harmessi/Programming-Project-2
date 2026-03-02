# TaskFlow Pro

**Smart task management with dependencies, categories, and intelligent tracking**

A modern, full-stack task management application built with Python FastAPI and React, featuring advanced capabilities like task dependencies, categories, tags, due dates, and intelligent tracking.

## 🚀 Features

### Core Functionality
- ✅ **CRUD Operations** - Create, read, update, and delete tasks
- 🔍 **Advanced Search** - Full-text search across titles and descriptions
- 🏷️ **Categories & Tags** - Organize tasks with categories and multiple tags
- 📅 **Due Dates** - Set deadlines with automatic overdue detection
- 🔗 **Task Dependencies** - Link tasks with dependency tracking
- 📊 **Smart Statistics** - Real-time analytics and completion tracking
- 🎯 **Priority Levels** - Low, medium, and high priority tasks
- 📈 **Status Tracking** - Todo, in progress, and done states

### Advanced Features
- **Dependency Management** - Tasks can depend on other tasks
- **Blocked Status** - Automatic detection when dependencies aren't complete
- **Overdue Detection** - Visual indicators for overdue tasks
- **Category System** - Organize by homework, chores, study, shopping, etc.
- **Tag System** - Multiple tags per task for flexible organization
- **Search & Filter** - Powerful filtering by status, priority, category, tags, and more

### User Experience
- 🎨 **Beautiful UI** - Neumorphism design with custom color palette
- 📱 **Responsive Design** - Works perfectly on all devices
- 🔄 **Collapsible Sections** - Clean, uncluttered interface
- ⚡ **Real-time Updates** - Instant feedback on all actions
- ♿ **Accessible** - WCAG compliant with proper ARIA labels

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Pydantic** - Data validation and settings management
- **Python 3.14** - Latest Python features
- **File-based Storage** - Simple, portable data persistence

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Icons** - Beautiful icon library

## 📦 Installation

### Prerequisites
- Python 3.14+
- Node.js 18+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create and activate virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start the server:
```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`
API documentation (Swagger UI) at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🧪 Testing

This section provides step-by-step instructions to test the application.

### Quick Start

1. **Clone the repository:**
```bash
git clone <repository-url>
cd Programming-Project
```

2. **Start the Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
Backend will run at: `http://localhost:8000`

3. **Start the Frontend** (in a new terminal):
```bash
cd frontend
npm install
npm run dev
```
Frontend will run at: `http://localhost:5173` (or 5174 if 5173 is busy)

4. **Open the application** in your browser at `http://localhost:5173`

### API Testing via Swagger UI

**Access Swagger UI:** Open `http://localhost:8000/docs` in your browser

#### ✅ **1. View All Tasks**
- Endpoint: `GET /tasks`
- Click "Try it out" → "Execute"
- **Expected:** Returns 10 tasks with all fields (id, title, description, status, priority, category, tags, due_date, dependencies, is_overdue, can_start)

#### ✅ **2. Search Functionality**
- Endpoint: `GET /tasks` with `search` parameter
- Enter `search: homework`
- Click "Execute"
- **Expected:** Returns 2 tasks (math homework, English essay)

#### ✅ **3. Filter by Category**
- Endpoint: `GET /tasks` with `category` parameter
- Enter `category: chores`
- Click "Execute"
- **Expected:** Returns 2 tasks (Clean bedroom, Do laundry)

#### ✅ **4. Filter by Tags**
- Endpoint: `GET /tasks` with `tags` parameter
- Enter `tags: weekly`
- Click "Execute"
- **Expected:** Returns 4 tasks with "weekly" tag

#### ✅ **5. Filter by Status**
- Endpoint: `GET /tasks` with `status` parameter
- Enter `status: in_progress`
- Click "Execute"
- **Expected:** Returns 3 in-progress tasks

#### ✅ **6. View Task Statistics**
- Endpoint: `GET /tasks/stats`
- Click "Try it out" → "Execute"
- **Expected:** Returns stats showing 10 total, 1 completed (10%), 1 overdue, 7 categories, 27 tags

#### ✅ **7. Get Specific Task**
- Endpoint: `GET /tasks/{task_id}`
- Enter `task_id: 8`
- Click "Execute"
- **Expected:** Returns "Return library books" task with `is_overdue: true`

#### ✅ **8. View Task Dependencies**
- Endpoint: `GET /tasks/{task_id}/dependencies`
- Enter `task_id: 7`
- Click "Execute"
- **Expected:** Returns task #4 (Study for biology exam) that task #7 depends on

#### ✅ **9. Create New Task**
- Endpoint: `POST /tasks`
- Click "Try it out"
- Use this JSON:
```json
{
  "title": "Test Task for Grading",
  "description": "Testing task creation via API",
  "status": "todo",
  "priority": "high",
  "category": "testing",
  "tags": ["grading", "api-test"],
  "due_date": "2026-03-10T12:00:00",
  "dependencies": []
}
```
- Click "Execute"
- **Expected:** Returns 201 status with new task (id: 11)

#### ✅ **10. Update Task**
- Endpoint: `PUT /tasks/{task_id}`
- Enter `task_id: 11`
- Change status to "done" in JSON
- Click "Execute"
- **Expected:** Returns updated task with status "done"

#### ✅ **11. Delete Task**
- Endpoint: `DELETE /tasks/{task_id}`
- Enter `task_id: 11`
- Click "Execute"
- **Expected:** Returns success message

#### ✅ **12. Get Categories & Tags**
- Endpoint: `GET /categories` - Returns 7 categories
- Endpoint: `GET /tags` - Returns 27 unique tags

### Frontend Testing (Bonus - 5 minutes)

All features tested above via Swagger UI (except search and filtering) can also be tested through the visual interface.


### Troubleshooting

**Port Already in Use:**
- Backend: Change port in command: `--port 8001`
- Frontend: Vite will automatically try next available port

**Module Not Found:**
- Backend: Ensure virtual environment is activated
- Frontend: Run `npm install` again

**CORS Errors:**
- Check backend is running on port 8000
- Check frontend .env file has correct API URL

**No Tasks Showing:**
- Check backend is running
- Check browser console for errors
- Verify API URL in frontend/.env

## 📚 API Documentation

### Main Endpoints

#### Tasks
- `GET /tasks` - List all tasks with optional filters
- `GET /tasks/{id}` - Get specific task
- `POST /tasks` - Create new task
- `PUT /tasks/{id}` - Update task
- `DELETE /tasks/{id}` - Delete task
- `DELETE /tasks` - Delete all tasks

#### Statistics
- `GET /tasks/stats` - Get task statistics

#### Categories & Tags
- `GET /categories` - List all categories
- `GET /tags` - List all tags

#### Dependencies
- `GET /tasks/{id}/dependencies` - Get task dependencies
- `GET /tasks/{id}/dependents` - Get dependent tasks

### Query Parameters
- `search` - Search in title and description
- `status` - Filter by status (todo, in_progress, done)
- `priority` - Filter by priority (low, medium, high)
- `category` - Filter by category
- `tags` - Filter by tags (comma-separated)
- `completed` - Filter by completion status
- `overdue` - Filter overdue tasks
- `has_dependencies` - Filter tasks with/without dependencies


## 🤖 Development

This project was developed with the assistance of **Cline** (Claude 4.5 Sonnet), an AI coding assistant, to demonstrate modern full-stack development practices and architectural patterns.

---

**TaskFlow Pro** - Organize, prioritize, and accomplish your goals with smart task management.
