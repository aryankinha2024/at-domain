# ---------- Stage 1: Build frontend ----------
FROM node:20-alpine AS frontend-builder

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ .
RUN npm run build


# ---------- Stage 2: Runtime ----------
FROM node:20-alpine

WORKDIR /app/backend
ENV NODE_ENV=production
ENV PORT=3000

# Install backend deps
COPY backend/package*.json ./
RUN npm ci --only=production

# Copy backend source
COPY backend/ .

# Copy frontend build into backend/public
COPY --from=frontend-builder /app/frontend/dist ./public

EXPOSE 3000

# Start backend
CMD ["node", "index.js"]
