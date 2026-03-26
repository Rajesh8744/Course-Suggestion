# CourseCompass

CourseCompass is a full-stack web application designed to help pre-college students and post-college graduates discover the perfect educational path. By analyzing academic background, personal interests, career goals, and preferences, our advanced AI scoring engine provides personalized course recommendations.

![CourseCompass Preview](https://via.placeholder.com/1200x600.png?text=CourseCompass+Preview)

## Core Features

- **Dual Student Journeys**: Tailored flows for high-school graduates (Undergrad) and college graduates (Postgrad).
- **Intelligent Suggestion Engine**: Complex scoring algorithm weighting interests, career goals, eligibility, and preferences to output the top 12 matches.
- **Dynamic Profile Setup**: 4-step wizard for students to input academic and preference data.
- **Course Discovery**: Browse, filter, and search through a rich directory of Indian courses.
- **Admin Dashboard**: Analytics and complete CRUD management over the course database.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS v4, React Router DOM, Axios, Lucide React
- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB
- **Authentication**: JWT & bcrypt

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally (default: `mongodb://127.0.0.1:27017/coursecompass`)

### Installation & Setup

1. **Clone the repository** (or navigate to `course-suggestion` folder)

2. **Backend Setup**
```bash
cd backend
npm install
npm run seed  # Populates DB with 15+ curated Indian courses and an Admin user
```

3. **Frontend Setup**
```bash
cd frontend
npm install --legacy-peer-deps
```

### Running the Application

1. **Start the backend server** (from `backend/` directory)
```bash
npm run dev
```

2. **Start the frontend application** (from `frontend/` directory)
```bash
npm run dev
```

The application will be accessible at: `http://localhost:5173`

*(Note: The frontend Vite server proxies `/api` requests to the backend at `http://localhost:5000`)*

## Default Accounts

To explore the admin features, use the default seeded account:
- **Email**: `admin@coursesuggest.com`
- **Password**: `admin123`

## API Endpoints Reference

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| **Auth** | | | |
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Authenticate user & get token | Public |
| GET | `/api/auth/me` | Get current user | Private |
| **Profile** | | | |
| GET | `/api/students/profile` | Get student profile | Private |
| POST | `/api/students/profile` | Create student profile | Private |
| PUT | `/api/students/profile` | Update student profile | Private |
| **Courses** | | | |
| GET | `/api/courses` | Get all courses (with filters) | Public |
| GET | `/api/courses/:id` | Get course by ID | Public |
| GET | `/api/courses/categories/all` | Get unique categories | Public |
| POST | `/api/courses` | Create new course | Admin |
| PUT | `/api/courses/:id` | Update existing course | Admin |
| DELETE | `/api/courses/:id` | Delete course | Admin |
| **Suggestions** | | | |
| POST | `/api/suggestions/generate` | Run engine & save suggestions | Private |
| GET | `/api/suggestions/history` | Get user suggestion logs | Private |
| **Admin** | | | |
| GET | `/api/admin/stats` | Get dashboard metrics | Admin |
| GET | `/api/admin/users` | Get all users | Admin |

## Suggestion Engine Logic

Courses are scored against the student's profile based on the following weighted criteria:
- **+20 Points** per matched `interest` tag.
- **+25 Points** per matched `career goal` tag.
- **+15 Points** for academic stream or completed degree eligibility match.
- **+10 Points** for meeting the minimum grade/GPA requirements.
- **+5 Points** for matching the preferred learning mode (online/offline/hybrid).
- **+5 Points** for matching the preferred duration type (short/long term).

Ineligible courses (wrong stream, below min grade, or mismatched student type) are strictly filtered out before scoring.
