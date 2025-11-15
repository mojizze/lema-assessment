# Users & Posts Management Application

A full-stack application for managing users and their posts, built with React, TypeScript, and Express.

## 📋 Features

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

## 🚀 Quick Start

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

## 📁 Project Structure

```
lema/
├── backend/                    # Backend application
│   ├── src/
│   │   ├── controllers/       # Business logic
│   │   ├── middleware/        # Express middleware
│   │   ├── routes/           # API routes
│   │   ├── db/               # Database operations
│   │   ├── test/             # Test setup
│   │   └── index.ts          # Entry point
│   ├── config/               # Configuration files
│   ├── jest.config.js        # Jest configuration
│   ├── tsconfig.json         # TypeScript config
│   └── package.json
│
├── frontend/                  # Frontend application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API services
│   │   ├── types/            # TypeScript types
│   │   ├── config/           # App configuration
│   │   ├── test/             # Test setup
│   │   ├── App.tsx           # Root component
│   │   └── main.tsx          # Entry point
│   ├── vitest.config.ts      # Vitest configuration
│   ├── vite.config.ts        # Vite configuration
│   ├── tailwind.config.js    # Tailwind config
│   └── package.json
│
└── README.md                  # This file
```

## 🧪 Testing

### Backend Tests

Located in `backend/src/routes/posts.test.ts`

```bash
cd backend
npm test                    # Run all tests
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Run tests with coverage report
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
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Run tests with coverage report
```

**Test Coverage:**

- Component loading states
- Error states
- Data display states
- User interactions

## 🏗️ Architecture

### Backend Architecture

The backend follows a clean architecture pattern with separation of concerns:

- **Routes**: Thin layer defining API endpoints
- **Controllers**: Business logic and request handling
- **Middleware**: Error handling and async wrappers
- **Database**: Data access layer

See `backend/ARCHITECTURE.md` for detailed documentation.

### Frontend Architecture

The frontend uses modern React patterns:

- **Custom Hooks**: Encapsulate business logic (`usePosts`, `useUsers`, `usePagination`)
- **Reusable Components**: Modular UI components
- **Services Layer**: API communication
- **Type Safety**: Full TypeScript coverage

## 📡 API Endpoints

### Users

- `GET /users` - Get paginated users list
  - Query params: `pageNumber`, `pageSize`
- `GET /users/count` - Get total user count

### Posts

- `GET /posts` - Get posts by user ID
  - Query params: `userId`
- `POST /posts` - Create a new post
  - Body: `{ userId, title, body }`
- `DELETE /posts/:id` - Delete a post

## 🎨 Features Overview

### Users Table

- Pagination with 4 users per page
- Formatted address display
- Click to view user posts
- Clean, modern design with Inter font

### User Posts

- Grid layout of post cards
- Create new posts with modal interface
- Delete posts with optimistic updates
- Breadcrumb navigation
- No data state handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🐛 Troubleshooting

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
