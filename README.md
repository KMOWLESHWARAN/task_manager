# Mini MERN Task Manager (DevOps Practice Starter)

A minimal, plain JavaScript MERN application built specifically for practicing:
- Docker & Multi-stage builds
- Nginx Reverse Proxy & Docker Compose
- AWS EC2 Deployment
- GitHub Actions CI/CD (Lint, Test, Build, Scan, Push, Deploy)

## Quick Local Run (Without Docker)
1. **Backend:**
   ```bash
   cd backend
   cp ../.env.example .env
   npm install
   npm test
   npm start
   ```
2. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
