# Users & Posts Management Application

A full-stack application for managing users and their posts, built with React, TypeScript, and Express.

## Features

- **Users Management**: View paginated list of users with detailed information
- **Posts Management**: Create, view, and delete user posts
- **Responsive Design**: Modern UI with Tailwind CSS and Inter font
- **Optimistic Updates**: Instant UI feedback for delete operations
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **Testing**: Comprehensive unit tests for both frontend and backend

## 🛠️ Tech Stack

### Frontend

- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.2** - Build tool and dev server
- **React Router 7.9.6** - Client-side routing
- **TanStack Query 5.90.9** - Data fetching and caching
- **Tailwind CSS 4.1.17** - Styling
- **Vitest** - Unit testing

### Backend

- **Express 4.21.1** - Web framework
- **TypeScript 5.7.2** - Type safety
- **SQLite3 5.1.7** - Database
- **Jest** - Unit testing
- **Supertest** - API testing

## Quick Start

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd lema
   ```

2. **Install dependencies for both apps**

   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

### Running the Applications

#### Backend Server

```bash
cd backend

# Development mode (with hot reload)
npm run dev

# Production mode
npm run build
npm start

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

The backend server will start on **http://localhost:3001**

#### Frontend Application

```bash
cd frontend

# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

The frontend app will start on **http://localhost:5173**

## ⚙️ Configuration

### Backend Configuration

Configuration files are located in `backend/config/`:

- `default.json` - Default configuration
- `test.json` - Test environment configuration

Example configuration:

```json
{
  "port": 3001,
  "dbPath": "./database.sqlite"
}
```

### Frontend Configuration

Create a `.env` file in the `frontend/` directory (use `.env.example` as template):

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:3001
```

For production, update the API URL accordingly.

## Testing

### Backend Tests

Located in `backend/src/routes/posts.test.ts`

```bash
cd backend
npm test                    # Run all tests
```

**Test Coverage:**

- DELETE endpoint validation and success scenarios
- Error handling for database failures
- Various post ID formats (numeric, UUID, special characters)

### Frontend Tests

Located in `frontend/src/` with `.test.tsx` extension

```bash
cd frontend
npm test                    # Run all tests
```

**Test Coverage:**

- Component loading states
- Error states
- Data display states
- User interactions

## Troubleshooting

### Backend won't start

- Check if port 3001 is already in use
- Verify all dependencies are installed (`npm install`)
- Check database file permissions

### Frontend can't connect to backend

- Ensure backend is running on port 3001
- Check `VITE_API_BASE_URL` in `.env` file
- Verify CORS settings in backend

### Tests failing

- Clear test cache: `npm test -- --clearCache`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version compatibility

## Viewing the application

The application is hosted on [render.com](https://render.com/) and the output can be access using the URLs below;

- Frontend: https://lema-frontend-ve0v.onrender.com/
- Backend: https://lema-assessment-tfjh.onrender.com/
