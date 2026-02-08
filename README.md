# Todo App - Multi-User Web Application with AI Chatbot

A modern, secure multi-user todo application built with Next.js, FastAPI, and Neon Serverless PostgreSQL. Features JWT-based authentication with Better Auth, AI-powered chatbot assistant, and Kubernetes deployment via Helm.

## Features

- **User Authentication**: Secure signup/signin with Better Auth and JWT tokens
- **Task Management**: Create, read, update, delete, and toggle task completion
- **AI Chatbot** (Phase III): Natural language task management with OpenAI Agents + MCP tools
- **User-Scoped Data**: Each user sees only their own tasks
- **Real-time Validation**: Form validation with instant feedback
- **Responsive Design**: Works on desktop and mobile devices
- **Secure API**: JWKS-based JWT verification with EdDSA signatures
- **Kubernetes Ready**: Helm chart for local Minikube and cloud deployment

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15+ (App Router) |
| Backend | Python FastAPI |
| ORM | SQLModel |
| Database | Neon Serverless PostgreSQL |
| Authentication | Better Auth (JWT with EdDSA) |
| Styling | Tailwind CSS |
| AI Agent | OpenAI Agents SDK + MCP |
| Container | Docker |
| Orchestration | Kubernetes (Helm) |

## Project Structure

```
todo-phase4/
├── frontend/                    # Next.js 15+ App Router
│   ├── app/                     # App Router pages and layouts
│   │   ├── (auth)/              # Auth pages (login, signup)
│   │   ├── (dashboard)/         # Protected routes (tasks, chat)
│   │   └── api/auth/[...all]/   # Better Auth API routes
│   ├── components/              # Reusable UI components
│   ├── lib/                     # Utilities and auth client
│   ├── Dockerfile               # Multi-stage production build
│   └── package.json
│
├── backend/                     # Python FastAPI
│   ├── app/
│   │   ├── main.py              # FastAPI app entry
│   │   ├── routers/             # API route handlers (tasks, chat)
│   │   ├── models/              # SQLModel database models
│   │   ├── schemas/             # Pydantic schemas
│   │   ├── auth/                # JWT verification & security
│   │   ├── agent/               # AI agent runner (Phase III)
│   │   ├── mcp/                 # MCP server & tools (Phase III)
│   │   └── database.py          # Neon PostgreSQL connection
│   ├── Dockerfile               # Production build
│   ├── requirements.txt
│   └── .env.example
│
├── todo-chatbot/                # Helm Chart for Kubernetes
│   ├── Chart.yaml               # Chart metadata (v3.0.0)
│   ├── values.yaml              # Default configuration
│   ├── values-local.yaml        # Local secrets (gitignored)
│   └── templates/
│       ├── frontend-deployment.yaml
│       ├── backend-deployment.yaml
│       ├── frontend-service.yaml
│       ├── backend-service.yaml
│       ├── configmap.yaml
│       ├── secret.yaml
│       ├── ingress.yaml
│       ├── hpa.yaml
│       └── serviceaccount.yaml
│
├── specs/                       # Feature specifications
├── history/                     # Development history (PHRs, ADRs)
└── .specify/                    # Spec-Kit Plus configuration
```

## Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- Neon PostgreSQL database (or any PostgreSQL)
- Docker (for containerized deployment)
- Minikube + Helm (for Kubernetes deployment)

## Setup Instructions

### Option A: Local Development

#### 1. Clone the Repository

```bash
git clone https://github.com/AnumAhte/Todo-app-phase4.git
cd Todo-app-phase4
```

#### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your database URL and JWT secret
```

**Backend Environment Variables (.env):**
```env
DATABASE_URL=postgresql+asyncpg://user:password@host/database
JWT_SECRET=your-secure-secret-key-min-32-chars
BETTER_AUTH_URL=http://localhost:3000
ALLOWED_ORIGINS=http://localhost:3000
CLOCK_SKEW_SECONDS=30
OPENAI_API_KEY=sk-your-openai-api-key
```

#### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.local.example .env.local
# Edit .env.local with your configuration
```

**Frontend Environment Variables (.env.local):**
```env
BETTER_AUTH_SECRET=your-secure-secret-key-min-32-chars
NEXT_PUBLIC_API_URL=http://localhost:8000
BETTER_AUTH_URL=http://localhost:3000
DATABASE_URL=postgresql://user:password@host/database
```

#### 4. Running Locally

**Start Backend (Terminal 1):**
```bash
cd backend
.venv\Scripts\activate  # Windows
uvicorn app.main:app --reload --port 8000
```

**Start Frontend (Terminal 2):**
```bash
cd frontend
npm run dev
```

**Access:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

### Option B: Kubernetes Deployment (Minikube)

#### 1. Start Minikube

```bash
minikube start
```

#### 2. Build Docker Images (inside Minikube's Docker daemon)

```bash
# Point Docker CLI to Minikube's daemon
eval $(minikube docker-env)     # Linux/Mac
# or for PowerShell:
& minikube -p minikube docker-env --shell powershell | Invoke-Expression

# Build images
docker build -t todo-frontend:latest ./frontend
docker build -t todo-backend:latest ./backend
```

Or load pre-built images:
```bash
minikube image load todo-frontend:latest
minikube image load todo-backend:latest
```

#### 3. Configure Secrets

Create `todo-chatbot/values-local.yaml` (gitignored):
```yaml
secrets:
  DATABASE_URL: "postgresql+asyncpg://user:pass@host/db"
  FRONTEND_DATABASE_URL: "postgresql://user:pass@host/db"
  JWT_SECRET: "your-secret-key-min-32-characters"
  BETTER_AUTH_SECRET: "your-secret-key-min-32-characters"
  OPENAI_API_KEY: "sk-your-openai-api-key"
```

#### 4. Deploy with Helm

```bash
helm install todo ./todo-chatbot -f ./todo-chatbot/values-local.yaml
```

#### 5. Access the Application

**Port Forwarding (recommended):**
```bash
# Terminal 1 - Frontend (http://localhost:3000)
kubectl port-forward svc/todo-todo-chatbot-frontend 3000:3000

# Terminal 2 - Backend (http://localhost:8000)
kubectl port-forward svc/todo-todo-chatbot-backend 8000:8000
```

**Minikube Service (alternative):**
```bash
minikube service todo-todo-chatbot-frontend
minikube service todo-todo-chatbot-backend
```

#### 6. Verify Deployment

```bash
# Check pods
kubectl get pods -l "app.kubernetes.io/instance=todo"

# Check services
kubectl get svc

# View logs
kubectl logs -l app.kubernetes.io/component=frontend
kubectl logs -l app.kubernetes.io/component=backend
```

#### Helm Chart Architecture

```
                    ┌──────────────────────────────────┐
                    │         Kubernetes Cluster        │
                    │                                   │
                    │  ┌─────────────┐ ┌─────────────┐ │
                    │  │  Frontend   │ │  Backend    │ │
  User Browser ────────│  Next.js    │ │  FastAPI    │ │
                    │  │  Port 3000  │ │  Port 8000  │ │
                    │  └──────┬──────┘ └──────┬──────┘ │
                    │         │               │        │
                    │  ┌──────┴───────────────┴──────┐ │
                    │  │    ConfigMap + Secret        │ │
                    │  │  (env vars, credentials)    │ │
                    │  └─────────────────────────────┘ │
                    └──────────────────────────────────┘
                                      │
                              ┌───────┴───────┐
                              │  Neon Cloud   │
                              │  PostgreSQL   │
                              └───────────────┘
```

| K8s Resource | Name | Purpose |
|-------------|------|---------|
| Deployment | `todo-todo-chatbot-frontend` | Next.js app (1 replica) |
| Deployment | `todo-todo-chatbot-backend` | FastAPI app (1 replica) |
| Service | `todo-todo-chatbot-frontend` | NodePort 30000 -> 3000 |
| Service | `todo-todo-chatbot-backend` | NodePort 30080 -> 8000 |
| ConfigMap | `todo-todo-chatbot-config` | URLs, CORS config |
| Secret | `todo-todo-chatbot-secrets` | DB credentials, JWT, API keys |
| ServiceAccount | `todo-todo-chatbot` | Pod identity |

---

## API Endpoints

### Authentication (via Better Auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/sign-up/email` | Register new user |
| POST | `/api/auth/sign-in/email` | Login user |
| POST | `/api/auth/sign-out` | Logout user |
| GET | `/api/auth/session` | Get current session |
| GET | `/api/auth/token` | Get JWT token for API |
| GET | `/api/auth/jwks` | Public keys for JWT verification |

### Tasks API (Backend)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/{user_id}/tasks` | List user's tasks |
| POST | `/api/{user_id}/tasks` | Create new task |
| GET | `/api/{user_id}/tasks/{task_id}` | Get specific task |
| PUT | `/api/{user_id}/tasks/{task_id}` | Update task |
| DELETE | `/api/{user_id}/tasks/{task_id}` | Delete task |
| PATCH | `/api/{user_id}/tasks/{task_id}/toggle` | Toggle completion |

### Chat API (Phase III)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/{user_id}/chat` | Send message to AI agent |
| GET | `/api/{user_id}/conversations` | List conversations |

**All endpoints require JWT authentication via `Authorization: Bearer <token>` header.**

## Authentication Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Browser   │────▶│  Frontend   │────▶│ Better Auth │
│             │     │  (Next.js)  │     │   (JWT)     │
└─────────────┘     └─────────────┘     └─────────────┘
                           │                   │
                           │ JWT Token         │ JWKS
                           ▼                   ▼
                    ┌─────────────┐     ┌─────────────┐
                    │   Backend   │────▶│    Neon     │
                    │  (FastAPI)  │     │ PostgreSQL  │
                    └─────────────┘     └─────────────┘
```

1. User signs in via Better Auth on frontend
2. Better Auth issues JWT token (EdDSA signed)
3. Frontend includes JWT in API requests to backend
4. Backend verifies JWT using JWKS public keys
5. Backend returns user-scoped data

## Security Features

- **JWT with EdDSA**: Secure token signing with Ed25519 keys
- **JWKS Verification**: Public key rotation support
- **Password Hashing**: Secure password storage via Better Auth
- **CORS Protection**: Configured allowed origins
- **User Isolation**: Strict user-scoped data access
- **SQL Injection Prevention**: Parameterized queries via SQLModel
- **httpOnly Cookies**: XSS protection for session tokens
- **Non-root Containers**: Both Docker images run as unprivileged users
- **Kubernetes Secrets**: Credentials stored as K8s Secrets (base64-encoded)

## Development

### Running Tests

```bash
# Backend tests
cd backend
pytest

# Frontend type check
cd frontend
npm run type-check
```

### Code Quality

```bash
# Backend linting
cd backend
ruff check .

# Frontend linting
cd frontend
npm run lint
```

### Helm Chart Management

```bash
# Lint chart
helm lint ./todo-chatbot

# Dry-run template
helm template todo ./todo-chatbot

# Upgrade after changes
helm upgrade todo ./todo-chatbot -f ./todo-chatbot/values-local.yaml

# Uninstall
helm uninstall todo
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [FastAPI](https://fastapi.tiangolo.com/) - Python web framework
- [Better Auth](https://better-auth.com/) - Authentication library
- [Neon](https://neon.tech/) - Serverless PostgreSQL
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [OpenAI](https://openai.com/) - AI agents SDK
- [Helm](https://helm.sh/) - Kubernetes package manager
- [Minikube](https://minikube.sigs.k8s.io/) - Local Kubernetes
