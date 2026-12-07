# Rapidflow

**Rapidflow** is a Zapier-style workflow automation platform. Users build *zaps*: a **trigger** (such as an incoming webhook) followed by one or more **actions** (such as sending an email or posting to Slack). When the trigger fires, Rapidflow runs the actions in order, without the user writing or hosting any glue code.

---

## Objective

Build an event-driven automation engine that:

- Lets a user design a multi-step workflow visually, in minutes.
- Accepts trigger events reliably over HTTP webhooks.
- Never loses an accepted event, even if a downstream service crashes.
- Scales execution independently of event ingestion.

## Purpose

Teams connect many SaaS tools, and most of the "integration" between them is repetitive glue code: receive a webhook, transform it, call another API. Rapidflow turns that glue into configuration. It is positioned as a **simpler alternative to Zapier**: the same trigger-to-actions model with a lighter experience.

Intended users:

- **Developers and technical builders** who understand webhooks and want to skip writing and running their own automation service.
- **Non-technical users** who want no-code automation through a visual editor.

---

## Features

- Email-based **sign up / sign in** with hashed passwords (bcrypt) and JWT auth.
- **Visual zap editor** (`/zap/create`) built on a node graph: one trigger node connected to multiple ordered action nodes.
- Available triggers and actions are **served by the backend**, so new integrations need no frontend change.
- **Zap dashboard** (`/zaps`) listing the user's zaps with their trigger and actions.
- **Webhook ingestion** at a per-zap URL: `POST /hooks/catch/:userId/:zapId`.
- **Reliable event pipeline** using the transactional outbox pattern and Kafka.

---

## Technologies

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, React Flow (`@xyflow/react`) |
| API server | Node.js, Express, TypeScript, Zod (validation), JSON Web Tokens, bcryptjs |
| Database | PostgreSQL with Prisma ORM |
| Messaging | Apache Kafka (via `kafkajs`) |
| Patterns | Transactional outbox, at-least-once delivery with manual offset commits |
| Infrastructure | Docker Compose, Caddy (automatic HTTPS), pnpm workspaces |

---

## Architecture

Rapidflow is a pnpm-workspaces monorepo of five independently deployable services plus shared packages:

```
Rapidflow/
├── apps/
│   ├── frontend/          # Next.js web app: landing page, auth, zap editor, dashboard
│   ├── primary-backend/   # REST API: users, zaps, available triggers/actions   (port 8080)
│   ├── hooks/             # Webhook ingestion service                           (port 5001)
│   ├── processor/         # Outbox processor: moves pending runs from Postgres to Kafka
│   └── worker/            # Kafka consumer: executes zap actions
└── packages/
    ├── db/                # @rapidflow/db: the single Prisma schema, migrations and client
    └── kafka/             # @rapidflow/kafka: shared Kafka client factory and topic name
```

All database schema changes happen in `packages/db` only.

Docker setup at the repo root: `docker-compose.yml` (full local stack), `docker-compose.prod.yml` (production overrides), `Caddyfile` (HTTPS routing), and a `Dockerfile` in each app.

### System diagram

```
                 ┌──────────────┐   REST (JWT)   ┌──────────────────┐
   User ───────▶ │   frontend   │ ─────────────▶ │ primary-backend  │
                 │  (Next.js)   │                │   (Express)      │
                 └──────────────┘                └────────┬─────────┘
                                                          │ Prisma
                                                          ▼
 External app ──webhook──▶ ┌─────────┐   one tx    ┌──────────────┐
                           │  hooks  │ ──────────▶ │  PostgreSQL  │
                           └─────────┘  ZapRun +   │              │
                                        Outbox     └──────┬───────┘
                                                          │ poll outbox
                                                          ▼
                                                   ┌──────────────┐
                                                   │  processor   │
                                                   └──────┬───────┘
                                                          │ produce
                                                          ▼
                                                   ┌──────────────┐
                                                   │    Kafka     │
                                                   │ "zap-events" │
                                                   └──────┬───────┘
                                                          │ consume
                                                          ▼
                                                   ┌──────────────┐
                                                   │    worker    │ ──▶ actions
                                                   └──────────────┘
```

### Event flow

1. **Trigger:** an external app calls `POST /hooks/catch/:userId/:zapId` with a JSON payload.
2. **Ingest:** the `hooks` service writes a `ZapRun` (holding the payload as metadata) and a `ZapRunOutbox` row **in a single database transaction**. Either both exist or neither does.
3. **Relay:** the `processor` polls the outbox in batches, publishes each `zapRunId` to the Kafka topic `zap-events`, then deletes the relayed outbox rows.
4. **Execute:** the `worker` (consumer group `main-worker`) consumes events and runs the zap's actions. Auto-commit is disabled; the offset is committed only **after** processing succeeds, so a crashed worker re-processes the event instead of dropping it.

### Why the outbox pattern?

Writing to the database and publishing to Kafka are two separate systems; doing both directly in the webhook handler risks an event being saved but never queued (or queued but never saved). The outbox makes the database the single source of truth: the webhook only needs one atomic write, and the processor guarantees that everything in the outbox eventually reaches Kafka.

### Data model

| Model | Description |
|---|---|
| `User` | Account (name, email, bcrypt-hashed password) |
| `Zap` | A workflow owned by a user, with a name |
| `Trigger` | The single trigger of a zap, pointing to an `AvailableTriggers` type |
| `Action` | An ordered step of a zap (`sortingOrder`), pointing to an `AvailableActions` type |
| `AvailableTriggers` / `AvailableActions` | Catalog of supported trigger and action types |
| `ZapRun` | One execution of a zap, with the trigger payload as `metadata` |
| `ZapRunOutbox` | Pending runs waiting to be relayed to Kafka |

### API reference (`primary-backend`)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/user/signup` | — | Create an account |
| POST | `/api/v1/user/signin` | — | Sign in, returns a JWT |
| GET | `/api/v1/user` | JWT | Current user's details |
| POST | `/api/v1/zap` | JWT | Create a zap with a trigger and ordered actions |
| GET | `/api/v1/zap` | JWT | List the user's zaps |
| GET | `/api/v1/zap/:zapId` | — | Get one zap |
| GET | `/api/v1/trigger/available` | — | List available triggers |
| GET | `/api/v1/action/available` | — | List available actions |

Authenticated requests send `Authorization: Bearer <token>`.

---

## Getting started

There are two ways to run Rapidflow locally:

- **Option A: everything in Docker.** One command, nothing to install except Docker. Best for trying the project.
- **Option B: develop with pnpm.** Postgres and Kafka run in Docker, the code runs on your machine. Best for working on the code.

### Option A: run everything in Docker

**Prerequisites:** Git and [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
git clone https://github.com/CodeAnk2829/Rapidflow.git
cd Rapidflow
cp .env.example .env          # the defaults work as-is for local use
docker compose up --build
```

The first run takes a few minutes to download base images and install dependencies; later runs are mostly cached. Add `-d` to run in the background.

Containers start in this order:

1. `postgres` and `kafka` start and wait until healthy.
2. `migrate` applies database migrations and seeds the trigger/action catalog, then exits.
3. `create-topics` creates the `zap-events` Kafka topic, then exits.
4. `primary-backend`, `hooks`, `processor`, `worker`, and `frontend` start.

Check the status with `docker compose ps -a`. `migrate` and `create-topics` should show `Exited (0)`; everything else should be `Up`.

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| API (`primary-backend`) | http://localhost:8080 |
| Webhooks (`hooks`) | http://localhost:5001 |
| Postgres | `localhost:5432` |
| Kafka | `localhost:9092` |

Useful commands:

```bash
docker compose logs -f processor worker   # follow logs of specific services
docker compose down                       # stop everything (keeps data)
docker compose down -v                    # stop and wipe the database and Kafka data
```

If a port is already in use, stop whatever is using it, or change `POSTGRES_PORT` / `KAFKA_PORT` in `.env`.

### Option B: develop with pnpm

**Prerequisites:** Node.js 18+, [pnpm](https://pnpm.io), and Docker.

**1. Start only Postgres and Kafka in Docker:**

```bash
cp .env.example .env
docker compose up -d postgres kafka create-topics
```

**2. Configure environment variables.** Every app and `packages/db` has a `.env.example`. Copy each one to `.env` (`.env.local` for the frontend). The defaults point at the Docker containers above.

| Location | Variables |
|---|---|
| `packages/db/.env` | `DATABASE_URL` (used by the Prisma CLI and the seed script) |
| `apps/primary-backend/.env` | `DATABASE_URL`, `JWT_SECRET` (required), `CORS_ORIGIN` |
| `apps/hooks/.env` | `DATABASE_URL` |
| `apps/processor/.env` | `DATABASE_URL`, `KAFKA_BROKERS`, `OUTBOX_POLL_INTERVAL_MS` (optional) |
| `apps/worker/.env` | `KAFKA_BROKERS` |
| `apps/frontend/.env.local` | `NEXT_PUBLIC_URL` |

**3. Install, migrate, seed, build, and run:**

```bash
pnpm install          # installs every workspace
pnpm db:deploy        # applies migrations from packages/db
pnpm build            # builds packages first, then all apps
pnpm db:seed          # adds the Webhooks trigger and Email/Solana actions

pnpm start:backend    # API server
pnpm start:hooks      # webhook service
pnpm start:processor  # outbox processor
pnpm start:worker     # worker
pnpm dev:frontend     # frontend (http://localhost:3000)
```

To change the schema, edit `packages/db/prisma/schema.prisma` and run `pnpm db:migrate`. To add a trigger or action to the catalog, add it to `packages/db/src/seed.ts` and run `pnpm db:seed` again (it is safe to re-run).

### Fire a test webhook

Sign up at http://localhost:3000 and create a zap. Get your `userId` and the zap's `id` from `GET http://localhost:8080/api/v1/zap` (with your token), then:

```bash
curl -X POST http://localhost:5001/hooks/catch/<userId>/<zapId> \
  -H "Content-Type: application/json" \
  -d '{"comment": "hello from a webhook"}'
```

You should see the processor relay the run and the worker log the event (`docker compose logs -f processor worker` in Option A).

---

## Deploying to production (single server, e.g. AWS EC2)

The backend runs on one server with Docker Compose; the frontend is deployed separately (e.g. on Vercel).

`docker-compose.prod.yml` is layered on top of `docker-compose.yml` and:

- adds **Caddy** as the only container reachable from the internet (ports 80/443), with automatic HTTPS certificates;
- removes every other published port, so Postgres, Kafka, and the services are reachable only inside Docker;
- skips the `frontend` container;
- refuses to start unless real secrets and domains are set in `.env`.

```
Browser ──▶ Vercel (frontend)
        ──▶ https://API_DOMAIN   ──▶ Caddy ──▶ primary-backend ──▶ postgres
External app ──▶ https://HOOKS_DOMAIN ──▶ Caddy ──▶ hooks ──▶ postgres
                                         processor ──▶ kafka ──▶ worker
```

**1. Prepare the server**

- Launch an instance with at least 2 GB RAM (e.g. `t3.small`, Ubuntu). For burstable instances, set CPU credits to **Standard** to avoid surprise charges.
- Attach a static public IP (Elastic IP on AWS).
- Firewall / security group: allow `22` from your IP only, and `80` and `443` from anywhere. Do not open `5432` or `9092`.
- Create two DNS `A` records pointing at the server IP, for example `api.example.com` and `hooks.example.com`.
- Install Docker and the Compose plugin, then clone the repository.

**2. Create `.env` on the server** (never commit it):

```bash
cp .env.example .env
```

Then set at least:

| Variable | Value |
|---|---|
| `POSTGRES_PASSWORD` | Long random value, letters and digits only (`openssl rand -hex 24`) |
| `JWT_SECRET` | `openssl rand -hex 32` |
| `CORS_ORIGIN` | Your frontend URL, e.g. `https://rapidflow.vercel.app` |
| `API_DOMAIN` | e.g. `api.example.com` |
| `HOOKS_DOMAIN` | e.g. `hooks.example.com` |

**3. Start the stack**

```bash
./scripts/prod.sh up -d --build
```

`scripts/prod.sh` is a shortcut for `docker compose -f docker-compose.yml -f docker-compose.prod.yml`, so any Compose command works with it:

```bash
./scripts/prod.sh ps               # status
./scripts/prod.sh logs -f worker   # logs
```

**4. Point the frontend at the API.** In your frontend host (e.g. Vercel, root directory `apps/frontend`), set `NEXT_PUBLIC_URL=https://api.example.com` and redeploy.

**Updating:** `git pull && ./scripts/prod.sh up -d --build`. Only changed images are rebuilt, and `migrate` applies any new migrations automatically.

**Backups:** the database lives in the `pgdata` Docker volume. Back it up regularly, for example with a nightly cron job:

```bash
./scripts/prod.sh exec -T postgres pg_dump -U postgres rapidflow > backup-$(date +%F).sql
```

---

## Impact

- **Less glue code:** repetitive "when X happens, do Y" integrations become a few clicks in a visual editor instead of a custom service to write, deploy, and maintain.
- **Reliability by design:** the transactional outbox plus manual Kafka offset commits give at-least-once processing; an accepted webhook is not silently lost when a service restarts.
- **Independent scaling:** ingestion (`hooks`), relay (`processor`), and execution (`worker`) are decoupled through Kafka, so more workers can be added under load without touching the webhook endpoint, and slow actions never block incoming events.
- **Extensibility:** triggers and actions are data, not code paths in the UI; adding an integration means adding a catalog entry and an executor in the worker.
- **Learning value:** the project demonstrates production patterns (event-driven microservices, the outbox pattern, message-queue semantics, JWT auth, schema validation) in a compact, readable codebase.

---

## Project status and roadmap

Rapidflow is under active development.

- [x] Auth (signup / signin / JWT)
- [x] Visual multi-step zap editor
- [x] Zap creation and listing
- [x] Webhook ingestion with transactional outbox
- [x] Outbox → Kafka relay and consumer with manual commits
- [ ] Real action executors in the worker (email, Slack, HTTP request)
- [ ] Per-action metadata (recipient, message templates using trigger payload)
- [ ] Zap run history and status in the dashboard
- [x] Shared Prisma schema package across services
- [x] Docker Compose for one-command local setup and single-server deployment

---

## Author

Built by [CodeAnk2829](https://github.com/CodeAnk2829).
