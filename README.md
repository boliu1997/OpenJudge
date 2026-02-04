# AlgoMaster - LeetCode-like Coding Platform

A full-stack web application for practicing coding problems, similar to LeetCode. Features real code execution with Judge0, progress tracking, and a clean user interface.

## Features

- 📝 Browse coding problems by difficulty and category
- 💻 Code editor with syntax highlighting (Monaco Editor)
- ▶️ Real code execution with Judge0 sandbox
- 📊 Progress tracking with localStorage
- 🎯 Multiple language support (JavaScript, Python, Java, C++, C, TypeScript)
- 🔒 Secure code execution with resource limits
- 📱 Responsive design

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Monaco Editor** - Code editor (powers VS Code)
- **TailwindCSS** - Styling
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Judge0 CE** - Code execution sandbox
- **Docker** - Containerization

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Docker Desktop** - [Download](https://www.docker.com/products/docker-desktop/)
- **Git** (optional)

## Getting Started

### 1. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

The default values should work for local development:
```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
JUDGE0_API_URL=http://localhost:2358
EXECUTION_RATE_LIMIT_WINDOW_MS=60000
EXECUTION_RATE_LIMIT_MAX=10
```

### 3. Start Judge0 (Code Execution Sandbox)

Judge0 runs in Docker containers. Start it with:

```bash
cd backend/docker
docker-compose up -d
```

This will start three containers:
- `judge0` - Code execution engine
- `postgres` - Database for Judge0
- `redis` - Cache for Judge0

**Wait 30-60 seconds** for Judge0 to fully initialize.

Check if Judge0 is running:
```bash
curl http://localhost:2358/system_info
```

To stop Judge0:
```bash
docker-compose down
```

### 4. Start the Backend Server

```bash
cd backend
npm run dev
```

The backend API will be available at: `http://localhost:3000`

### 5. Start the Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will be available at: `http://localhost:5173`

### 6. Open the Application

Open your browser and navigate to:
```
http://localhost:5173
```

You should see the AlgoMaster homepage with a list of coding problems!

## Project Structure

```
algorithm-platform/
├── backend/                    # Node.js/Express API
│   ├── src/
│   │   ├── controllers/       # Request handlers
│   │   ├── services/          # Business logic
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Express middleware
│   │   ├── config/            # Configuration files
│   │   ├── data/              # Static problem data
│   │   └── app.js             # Express app entry point
│   ├── docker/                # Judge0 Docker setup
│   └── package.json
│
├── frontend/                   # React application
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API client & localStorage
│   │   ├── context/           # React context
│   │   └── styles/            # CSS files
│   └── package.json
│
└── README.md
```

## API Endpoints

### Problems
- `GET /api/problems` - List all problems (with optional filters)
  - Query params: `?difficulty=Easy&category=Array&search=two`
- `GET /api/problems/:problemId` - Get problem details
- `GET /api/problems/meta/categories` - Get all categories

### Code Execution
- `POST /api/execute` - Execute code
  - Body: `{ problemId, language, code, testCaseId? }`
  - Rate limited: 10 requests per minute
- `GET /api/execute/languages` - Get supported languages

### Health
- `GET /api/health` - Health check

## Usage Guide

### 1. Browse Problems
- Visit the homepage to see all available problems
- Problems are displayed with difficulty level and category tags

### 2. Solve a Problem
- Click on any problem to view details
- Read the description, examples, and constraints
- (Code editor will be added in next phase)

### 3. Track Progress
- Click "Progress" in the header to view your stats
- See solved problems count by difficulty
- View submission history

## Development

### Backend Development
```bash
cd backend
npm run dev    # Start with nodemon (auto-reload)
```

### Frontend Development
```bash
cd frontend
npm run dev    # Start Vite dev server (HMR enabled)
```

### Build for Production

#### Backend
```bash
cd backend
npm start      # Production mode
```

#### Frontend
```bash
cd frontend
npm run build  # Build to /dist folder
npm run preview  # Preview production build
```

## Troubleshooting

### Problem: Judge0 not responding
**Solution:**
1. Check if Docker containers are running: `docker ps`
2. Check Judge0 logs: `docker logs judge0-judge0-1`
3. Restart Judge0: `cd backend/docker && docker-compose restart`

### Problem: Backend can't connect to Judge0
**Solution:**
- Ensure Judge0 is running on port 2358
- Check `JUDGE0_API_URL` in `.env` file
- Wait 30-60 seconds after starting Judge0

### Problem: Frontend can't reach backend
**Solution:**
- Ensure backend is running on port 3000
- Check browser console for CORS errors
- Verify `FRONTEND_URL` in backend `.env`

### Problem: Node.js not found
**Solution:**
1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Verify installation: `node --version` and `npm --version`
3. Restart your terminal

### Problem: Docker command not found
**Solution:**
1. Install Docker Desktop from [docker.com](https://www.docker.com/products/docker-desktop/)
2. Start Docker Desktop application
3. Verify: `docker --version`

## Deployment

We provide **two deployment options** for Judge0:

### Option 1: RapidAPI Judge0 (Recommended for Render Free Tier)
Use Judge0's hosted API - no infrastructure needed!
- ✅ Works perfectly on Render's free tier
- ✅ Free tier: 50 requests/day (no credit card)
- ✅ Simple setup

📖 **See [JUDGE0_SETUP.md](backend/JUDGE0_SETUP.md)** for step-by-step instructions

### Option 2: Docker Deployment on Render
Deploy Judge0 as a Docker service on Render (requires more setup)
- Supports unlimited executions
- Requires proper configuration for cgroups
- Works best on Linux-based hosting

📖 **See [RENDER_DEPLOYMENT.md](RENDER_DEPLOYMENT.md)** for full deployment guide

### Quick Deploy to Render

1. Push your code to GitHub
2. Connect GitHub to Render
3. Use `render.yaml` for automated deployment

```bash
git add .
git commit -m "Deploy to Render"
git push
```

Then follow the instructions in [RENDER_DEPLOYMENT.md](RENDER_DEPLOYMENT.md).

## Features Roadmap

### ✅ Completed Phases
- [x] Backend API with Express
- [x] Frontend with React + Vite
- [x] Judge0 integration (local + RapidAPI)
- [x] Monaco code editor with syntax highlighting
- [x] Real code execution (JavaScript, Python, Java)
- [x] Test case panel with tabs
- [x] Custom test cases
- [x] Progress tracking functionality
- [x] Basic layout and routing
- [x] 5 starter problems
- [x] Deployment configurations

### 🚧 To Be Implemented
- [ ] Problem filtering and search
- [ ] 30+ diverse problems
- [ ] Error handling improvements
- [ ] Loading states and skeletons
- [ ] Mobile responsiveness optimization
- [ ] User authentication (optional)
- [ ] Discussion forums (optional)

## Contributing

This is a learning project. Feel free to:
- Add more problems to `backend/src/data/problems.json`
- Improve UI/UX
- Add new features
- Fix bugs

## License

MIT License - Feel free to use this for learning purposes.

## Acknowledgments

- **Judge0** - Open-source code execution system
- **Monaco Editor** - Powers VS Code
- **LeetCode** - Inspiration for this project

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review Judge0 documentation: https://judge0.com/
3. Check your browser console for errors

Happy Coding! 🚀
