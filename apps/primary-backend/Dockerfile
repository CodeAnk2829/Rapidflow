# Build from the repo root:  docker build -f apps/primary-backend/Dockerfile .
FROM node:22-bookworm-slim

# openssl is required by the Prisma query engine
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*
RUN npm install -g pnpm@11.9.0

WORKDIR /app

# Install only this app, the shared packages it depends on, and the root tooling
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/primary-backend ./apps/primary-backend
RUN pnpm install --frozen-lockfile --filter rapidflow --filter "primary-backend..."

# Build shared packages first (incl. prisma generate), then the app
RUN pnpm --filter "primary-backend..." build

ENV NODE_ENV=production
WORKDIR /app/apps/primary-backend
USER node
CMD ["node", "dist/index.js"]
