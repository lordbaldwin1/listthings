# ListThings

A full-stack application with a Node.js/Express backend and Next.js frontend.

## Tech Stack

### Backend
- Node.js + TypeScript
- Express
- Drizzle ORM (PostgreSQL)
- Vitest for testing
- JWT authentication
- Zod for validation

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI
- Dark/Light theme support

## Prerequisites

- Node.js 20+
- pnpm 9+
- Docker and Docker Compose

## Getting Started

### 1. Clone and Install

```bash
# Install dependencies for both backend and frontend
pnpm install
```

### 2. Start the Database

```bash
# Start PostgreSQL in Docker
docker compose up -d
```

### 3. Set Up Environment Variables

```bash
# Backend
cp backend/.env.example backend/.env
```

### 4. Run Database Migrations

```bash
cd backend
pnpm db:push  # Push schema to database
# or
pnpm db:migrate  # Run migrations
```

### 5. Start Development Servers

```bash
# Terminal 1 - Backend
cd backend
pnpm dev

# Terminal 2 - Frontend
cd frontend
pnpm dev
```

The backend runs on http://localhost:3001 and frontend on http://localhost:3000.

## Available Scripts

### Root Level

| Command | Description |
|---------|-------------|
| `pnpm install` | Install all dependencies |
| `pnpm --filter backend <script>` | Run script in backend |
| `pnpm --filter frontend <script>` | Run script in frontend |
| `pnpm -r <script>` | Run script in all packages |

### Backend

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with hot reload |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm test` | Run tests in watch mode |
| `pnpm test:run` | Run tests once |
| `pnpm lint` | Lint code |
| `pnpm typecheck` | Type check |
| `pnpm db:generate` | Generate migrations |
| `pnpm db:migrate` | Run migrations |
| `pnpm db:push` | Push schema to database |
| `pnpm db:studio` | Open Drizzle Studio |

### Frontend

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Lint code |
| `pnpm typecheck` | Type check |

## Docker

### Local Development

```bash
# Start PostgreSQL only
docker compose up -d

# Stop
docker compose down

# Stop and remove volumes
docker compose down -v
```

### Production Build

```bash
# Build and run full stack
docker compose -f docker-compose.prod.yml up --build

# Required environment variables:
# - POSTGRES_PASSWORD
# - JWT_SECRET
# - CORS_ORIGIN (optional, defaults to http://localhost:3000)
# - NEXT_PUBLIC_API_URL (optional, defaults to http://localhost:3001)
```

## Deployment (Coolify)

This project is structured for easy deployment on Coolify:

### Option 1: Docker Compose

1. Create a new Docker Compose project in Coolify
2. Point to `docker-compose.prod.yml`
3. Configure environment variables in Coolify UI

### Option 2: Separate Services

1. Create separate applications for frontend and backend
2. Point each to their respective `Dockerfile`
3. Create a PostgreSQL database in Coolify
4. Configure environment variables for each service

### Environment Variables for Production

#### Backend
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for JWT signing
- `CORS_ORIGIN` - Frontend URL for CORS

#### Frontend
- `NEXT_PUBLIC_API_URL` - Backend API URL

## Project Structure

```
listthings/
├── backend/
│   ├── src/
│   │   ├── db/           # Database schema and connection
│   │   ├── middleware/   # Express middleware
│   │   ├── routes/       # API routes
│   │   └── index.ts      # App entry point
│   ├── tests/            # Test files
│   ├── drizzle/          # Migration files
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── app/          # Next.js App Router
│   │   ├── components/   # React components
│   │   ├── lib/          # Utilities
│   │   └── styles/       # CSS
│   └── Dockerfile
├── docker-compose.yml       # Local dev (Postgres only)
├── docker-compose.prod.yml  # Production (full stack)
└── pnpm-workspace.yaml
```

## License

MIT

