# Used for running the whole stack locally with Docker (production frontend is on Vercel).
# Build from the repo root:  docker build -f apps/frontend/Dockerfile .
FROM node:22-bookworm-slim

RUN npm install -g pnpm@11.9.0

WORKDIR /app

COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/frontend ./apps/frontend
RUN pnpm install --frozen-lockfile --filter rapidflow --filter frontend

# NEXT_PUBLIC_* values are baked into the bundle at build time
ARG NEXT_PUBLIC_URL=http://localhost:8080
ENV NEXT_PUBLIC_URL=$NEXT_PUBLIC_URL
RUN pnpm --filter frontend build

ENV NODE_ENV=production
WORKDIR /app/apps/frontend
USER node
EXPOSE 3000
CMD ["pnpm", "start"]
