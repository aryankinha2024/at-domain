# Backend Server

Express server that serves the React frontend and provides API endpoints.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

## Development

Run the server with auto-reload:
```bash
npm run dev
```

## Production

Build the frontend and start the server:
```bash
npm run build
npm start
```

The server will run on `http://localhost:3000` by default.

## API Endpoints

- `GET /api/health` - Health check endpoint

Add your API routes in `index.js`.
