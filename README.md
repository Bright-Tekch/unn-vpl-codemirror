# UNN VPL CodeMirror

A Virtual Programming Lab (VPL) with a CodeMirror 6 editor, Docker-based code execution, and PWA support.

## Getting Started

### Backend
```bash
cd backend
npm install
# Edit .env with your MySQL credentials
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Stack
- **Frontend:** React 18, Vite, CodeMirror 6, React Router v6, PWA (vite-plugin-pwa)
- **Backend:** Node.js (ESM), Express 4, MySQL2, JWT, bcryptjs
- **Execution:** Docker (sandboxed containers — implement in services/dockerService.js)
