# KOD+ 2027 Infra Arena Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium React + Three.js hackathon platform with animated landing, registration, team listing, admin dashboard, database storage, and Docker/Nginx deployment.

**Architecture:** Use a Vite React TypeScript frontend for the public experience and admin UI, an Express TypeScript API for registration and admin data, Prisma with PostgreSQL for persistence, and Docker Compose with Nginx as the single entry point. The 3D experience is isolated in focused React Three Fiber components so the registration flow remains fast and accessible.

**Tech Stack:** React, TypeScript, Vite, Three.js, React Three Fiber, Drei, Framer Motion, Express, Prisma, PostgreSQL, Docker Compose, Nginx, Vitest, Playwright.

---

## File Structure

- `package.json`: workspace scripts for frontend, backend, tests, and formatting.
- `frontend/package.json`: frontend dependencies and scripts.
- `frontend/src/main.tsx`: React entry.
- `frontend/src/App.tsx`: page shell and routing.
- `frontend/src/styles.css`: global design system, responsive rules, palette.
- `frontend/src/data/content.ts`: static landing content, schedule, bonus criteria.
- `frontend/src/components/arena/ArenaScene.tsx`: Three.js canvas and scene setup.
- `frontend/src/components/arena/CoreNode.tsx`: central KOD+ 2027 animated core.
- `frontend/src/components/arena/InfraNodes.tsx`: floating infrastructure and team nodes.
- `frontend/src/components/arena/DataLinks.tsx`: animated connection lines.
- `frontend/src/components/ui/*.tsx`: reusable buttons, panels, inputs, badges, metrics.
- `frontend/src/pages/LandingPage.tsx`: animated landing experience.
- `frontend/src/pages/RegisterPage.tsx`: participant registration flow.
- `frontend/src/pages/ParticipantsPage.tsx`: teams and participants listing.
- `frontend/src/pages/TournamentPage.tsx`: tournament table for teams and registration standings.
- `frontend/src/pages/AdminPage.tsx`: organizer dashboard.
- `frontend/src/lib/api.ts`: frontend API client.
- `frontend/src/lib/types.ts`: shared frontend types.
- `backend/package.json`: backend dependencies and scripts.
- `backend/src/server.ts`: Express app startup.
- `backend/src/routes/participants.ts`: registration and participant endpoints.
- `backend/src/routes/admin.ts`: admin metrics and status endpoints.
- `backend/src/routes/auth.ts`: simple admin login endpoint.
- `backend/src/services/registrationService.ts`: participant/team business logic.
- `backend/src/services/adminService.ts`: metrics and status logic.
- `backend/src/services/tournamentService.ts`: tournament table calculation.
- `backend/src/validation.ts`: request validation helpers.
- `backend/src/db.ts`: Prisma client.
- `backend/prisma/schema.prisma`: database schema.
- `backend/prisma/seed.ts`: demo seed data.
- `docker-compose.yml`: frontend, backend, database, and Nginx services.
- `nginx/default.conf`: reverse proxy config.
- `README.md`: setup, launch, ports, and demo path.

---

### Task 1: Scaffold The Workspace

**Files:**
- Create: `package.json`
- Create: `frontend/package.json`
- Create: `backend/package.json`
- Create: `.gitignore`
- Create: `README.md`

- [ ] **Step 1: Create root scripts**

Create `package.json`:

```json
{
  "name": "kod-plus-2027-infra-arena",
  "private": true,
  "scripts": {
    "dev": "concurrently \"npm run dev --workspace frontend\" \"npm run dev --workspace backend\"",
    "test": "npm run test --workspace frontend && npm run test --workspace backend",
    "build": "npm run build --workspace frontend && npm run build --workspace backend",
    "docker:up": "docker compose up --build",
    "docker:down": "docker compose down"
  },
  "workspaces": [
    "frontend",
    "backend"
  ],
  "devDependencies": {
    "concurrently": "^9.1.2"
  }
}
```

- [ ] **Step 2: Create frontend package**

Create `frontend/package.json`:

```json
{
  "name": "frontend",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --host 0.0.0.0",
    "build": "tsc -b && vite build",
    "preview": "vite preview --host 0.0.0.0",
    "test": "vitest run"
  },
  "dependencies": {
    "@react-three/drei": "^9.122.0",
    "@react-three/fiber": "^8.17.10",
    "framer-motion": "^11.18.2",
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "three": "^0.171.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@types/react": "^18.3.18",
    "@types/react-dom": "^18.3.5",
    "@types/three": "^0.171.0",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.7.2",
    "vite": "^6.0.5",
    "vitest": "^2.1.8"
  }
}
```

- [ ] **Step 3: Create backend package**

Create `backend/package.json`:

```json
{
  "name": "backend",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "test": "vitest run",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "seed": "tsx prisma/seed.ts"
  },
  "dependencies": {
    "@prisma/client": "^6.1.0",
    "cors": "^2.8.5",
    "express": "^4.21.2",
    "helmet": "^8.0.0",
    "zod": "^3.24.1"
  },
  "devDependencies": {
    "@types/cors": "^2.8.17",
    "@types/express": "^5.0.0",
    "@types/node": "^22.10.2",
    "prisma": "^6.1.0",
    "tsx": "^4.19.2",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  }
}
```

- [ ] **Step 4: Create ignore rules**

Create `.gitignore`:

```gitignore
node_modules
dist
.env
.env.local
coverage
.vite
*.log
backend/prisma/dev.db
```

- [ ] **Step 5: Create first README**

Create `README.md`:

```markdown
# KOD+ 2027 Infra Arena

React + Three.js hackathon platform with registration, teams, admin dashboard, database storage, and Docker/Nginx deployment.

## Local Development

```bash
npm install
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:4000

## Docker Demo

```bash
npm run docker:up
```

Site: http://localhost:8080
```

- [ ] **Step 6: Install dependencies**

Run:

```bash
npm install
```

Expected: npm installs workspace dependencies without errors.

- [ ] **Step 7: Commit**

Run:

```bash
git add package.json package-lock.json frontend/package.json backend/package.json .gitignore README.md
git commit -m "chore: scaffold kod plus workspace"
```

Expected: commit succeeds.

---

### Task 2: Build Backend Data Model And Validation

**Files:**
- Create: `backend/tsconfig.json`
- Create: `backend/prisma/schema.prisma`
- Create: `backend/src/validation.ts`
- Create: `backend/src/types.ts`
- Test: `backend/src/validation.test.ts`

- [ ] **Step 1: Create TypeScript config**

Create `backend/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "dist",
    "rootDir": ".",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src", "prisma"]
}
```

- [ ] **Step 2: Create Prisma schema**

Create `backend/prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum ParticipantStatus {
  pending
  approved
  rejected
}

model Team {
  id           String        @id @default(cuid())
  name         String        @unique
  createdAt    DateTime      @default(now())
  participants Participant[]
}

model Participant {
  id             String            @id @default(cuid())
  fullName       String
  email          String            @unique
  organization   String
  role           String
  skills         String
  lookingForTeam Boolean           @default(false)
  status         ParticipantStatus @default(pending)
  createdAt      DateTime          @default(now())
  teamId         String?
  team           Team?             @relation(fields: [teamId], references: [id])
}
```

- [ ] **Step 3: Write validation tests**

Create `backend/src/validation.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { registerParticipantSchema } from "./validation.js";

describe("registerParticipantSchema", () => {
  it("accepts a valid participant creating a team", () => {
    const result = registerParticipantSchema.safeParse({
      fullName: "Алексей Иванов",
      email: "alex@example.com",
      organization: "ИТМО",
      role: "Frontend",
      skills: "React, Three.js",
      teamMode: "create",
      teamName: "Signal Core"
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = registerParticipantSchema.safeParse({
      fullName: "Алексей Иванов",
      email: "bad-email",
      organization: "ИТМО",
      role: "Frontend",
      skills: "React",
      teamMode: "solo"
    });

    expect(result.success).toBe(false);
  });

  it("requires team name when creating a team", () => {
    const result = registerParticipantSchema.safeParse({
      fullName: "Алексей Иванов",
      email: "alex@example.com",
      organization: "ИТМО",
      role: "Frontend",
      skills: "React",
      teamMode: "create"
    });

    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 4: Run validation tests and verify failure**

Run:

```bash
npm run test --workspace backend -- validation.test.ts
```

Expected: FAIL because `backend/src/validation.ts` does not exist.

- [ ] **Step 5: Implement validation**

Create `backend/src/validation.ts`:

```ts
import { z } from "zod";

export const teamModeSchema = z.enum(["create", "join", "solo"]);

export const registerParticipantSchema = z
  .object({
    fullName: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(160),
    organization: z.string().trim().min(2).max(160),
    role: z.string().trim().min(2).max(80),
    skills: z.string().trim().min(2).max(400),
    teamMode: teamModeSchema,
    teamName: z.string().trim().min(2).max(80).optional()
  })
  .superRefine((value, context) => {
    if ((value.teamMode === "create" || value.teamMode === "join") && !value.teamName) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["teamName"],
        message: "Team name is required for this team mode"
      });
    }
  });

export type RegisterParticipantInput = z.infer<typeof registerParticipantSchema>;
```

Create `backend/src/types.ts`:

```ts
export type ParticipantStatus = "pending" | "approved" | "rejected";

export type PublicParticipant = {
  id: string;
  fullName: string;
  email: string;
  organization: string;
  role: string;
  skills: string;
  lookingForTeam: boolean;
  status: ParticipantStatus;
  createdAt: string;
  teamId: string | null;
  teamName: string | null;
};
```

- [ ] **Step 6: Run validation tests**

Run:

```bash
npm run test --workspace backend -- validation.test.ts
```

Expected: PASS.

- [ ] **Step 7: Commit**

Run:

```bash
git add backend
git commit -m "feat: add registration data model"
```

Expected: commit succeeds.

---

### Task 3: Implement Registration API

**Files:**
- Create: `backend/src/db.ts`
- Create: `backend/src/services/registrationService.ts`
- Create: `backend/src/services/registrationService.test.ts`
- Create: `backend/src/routes/participants.ts`
- Create: `backend/src/server.ts`

- [ ] **Step 1: Write service tests**

Create `backend/src/services/registrationService.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { normalizeTeamName, toLookingForTeam } from "./registrationService.js";

describe("registrationService helpers", () => {
  it("normalizes team names", () => {
    expect(normalizeTeamName("  Signal   Core  ")).toBe("Signal Core");
  });

  it("marks solo mode as looking for team", () => {
    expect(toLookingForTeam("solo")).toBe(true);
    expect(toLookingForTeam("create")).toBe(false);
    expect(toLookingForTeam("join")).toBe(false);
  });
});
```

- [ ] **Step 2: Run service tests and verify failure**

Run:

```bash
npm run test --workspace backend -- registrationService.test.ts
```

Expected: FAIL because `registrationService.ts` does not exist.

- [ ] **Step 3: Implement service and database client**

Create `backend/src/db.ts`:

```ts
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
```

Create `backend/src/services/registrationService.ts`:

```ts
import type { PrismaClient } from "@prisma/client";
import type { RegisterParticipantInput } from "../validation.js";

export function normalizeTeamName(name: string): string {
  return name.trim().replace(/\s+/g, " ");
}

export function toLookingForTeam(teamMode: RegisterParticipantInput["teamMode"]): boolean {
  return teamMode === "solo";
}

export async function registerParticipant(db: PrismaClient, input: RegisterParticipantInput) {
  const teamName = input.teamName ? normalizeTeamName(input.teamName) : undefined;

  const team =
    input.teamMode === "solo"
      ? null
      : await db.team.upsert({
          where: { name: teamName },
          update: {},
          create: { name: teamName as string }
        });

  return db.participant.create({
    data: {
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      organization: input.organization.trim(),
      role: input.role.trim(),
      skills: input.skills.trim(),
      lookingForTeam: toLookingForTeam(input.teamMode),
      teamId: team?.id
    },
    include: {
      team: true
    }
  });
}
```

- [ ] **Step 4: Run service tests**

Run:

```bash
npm run test --workspace backend -- registrationService.test.ts
```

Expected: PASS.

- [ ] **Step 5: Implement participant routes**

Create `backend/src/routes/participants.ts`:

```ts
import { Router } from "express";
import { prisma } from "../db.js";
import { registerParticipant } from "../services/registrationService.js";
import { registerParticipantSchema } from "../validation.js";

export const participantsRouter = Router();

participantsRouter.get("/", async (_request, response) => {
  const participants = await prisma.participant.findMany({
    orderBy: { createdAt: "desc" },
    include: { team: true }
  });

  response.json(
    participants.map((participant) => ({
      id: participant.id,
      fullName: participant.fullName,
      email: participant.email,
      organization: participant.organization,
      role: participant.role,
      skills: participant.skills,
      lookingForTeam: participant.lookingForTeam,
      status: participant.status,
      createdAt: participant.createdAt.toISOString(),
      teamId: participant.teamId,
      teamName: participant.team?.name ?? null
    }))
  );
});

participantsRouter.post("/", async (request, response) => {
  const parsed = registerParticipantSchema.safeParse(request.body);

  if (!parsed.success) {
    response.status(400).json({ message: "Invalid registration data", issues: parsed.error.flatten() });
    return;
  }

  try {
    const participant = await registerParticipant(prisma, parsed.data);
    response.status(201).json({
      id: participant.id,
      fullName: participant.fullName,
      email: participant.email,
      teamName: participant.team?.name ?? null,
      lookingForTeam: participant.lookingForTeam,
      status: participant.status
    });
  } catch (error) {
    response.status(409).json({ message: "Participant with this email may already exist" });
  }
});
```

- [ ] **Step 6: Implement server**

Create `backend/src/server.ts`:

```ts
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { participantsRouter } from "./routes/participants.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, service: "kod-plus-api" });
});

app.use("/api/participants", participantsRouter);

app.listen(port, () => {
  console.log(`KOD+ API listening on ${port}`);
});
```

- [ ] **Step 7: Build backend**

Run:

```bash
npm run build --workspace backend
```

Expected: PASS.

- [ ] **Step 8: Commit**

Run:

```bash
git add backend
git commit -m "feat: add participant registration api"
```

Expected: commit succeeds.

---

### Task 4: Implement Admin API And Seed Data

**Files:**
- Create: `backend/src/services/adminService.ts`
- Create: `backend/src/services/adminService.test.ts`
- Create: `backend/src/routes/admin.ts`
- Modify: `backend/src/server.ts`
- Create: `backend/prisma/seed.ts`

- [ ] **Step 1: Write admin metrics test**

Create `backend/src/services/adminService.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { calculateMetrics } from "./adminService.js";

describe("calculateMetrics", () => {
  it("calculates participant, team, and solo counts", () => {
    const metrics = calculateMetrics([
      { teamId: "team-1", lookingForTeam: false },
      { teamId: "team-1", lookingForTeam: false },
      { teamId: "team-2", lookingForTeam: false },
      { teamId: null, lookingForTeam: true }
    ]);

    expect(metrics).toEqual({
      totalParticipants: 4,
      totalTeams: 2,
      lookingForTeam: 1
    });
  });
});
```

- [ ] **Step 2: Run admin metrics test and verify failure**

Run:

```bash
npm run test --workspace backend -- adminService.test.ts
```

Expected: FAIL because `adminService.ts` does not exist.

- [ ] **Step 3: Implement admin service**

Create `backend/src/services/adminService.ts`:

```ts
type ParticipantMetricInput = {
  teamId: string | null;
  lookingForTeam: boolean;
};

export function calculateMetrics(participants: ParticipantMetricInput[]) {
  const teamIds = new Set(participants.flatMap((participant) => (participant.teamId ? [participant.teamId] : [])));

  return {
    totalParticipants: participants.length,
    totalTeams: teamIds.size,
    lookingForTeam: participants.filter((participant) => participant.lookingForTeam).length
  };
}
```

- [ ] **Step 4: Run admin metrics test**

Run:

```bash
npm run test --workspace backend -- adminService.test.ts
```

Expected: PASS.

- [ ] **Step 5: Implement admin routes**

Create `backend/src/routes/admin.ts`:

```ts
import { Router } from "express";
import { prisma } from "../db.js";
import { calculateMetrics } from "../services/adminService.js";

export const adminRouter = Router();

adminRouter.get("/summary", async (_request, response) => {
  const participants = await prisma.participant.findMany({
    orderBy: { createdAt: "desc" },
    include: { team: true }
  });

  const teams = await prisma.team.findMany({
    orderBy: { createdAt: "desc" },
    include: { participants: true }
  });

  response.json({
    metrics: calculateMetrics(participants),
    participants,
    teams
  });
});

adminRouter.patch("/participants/:id/status", async (request, response) => {
  const status = request.body?.status;

  if (!["pending", "approved", "rejected"].includes(status)) {
    response.status(400).json({ message: "Invalid status" });
    return;
  }

  const participant = await prisma.participant.update({
    where: { id: request.params.id },
    data: { status }
  });

  response.json(participant);
});
```

Modify `backend/src/server.ts`:

```ts
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { adminRouter } from "./routes/admin.js";
import { participantsRouter } from "./routes/participants.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, service: "kod-plus-api" });
});

app.use("/api/admin", adminRouter);
app.use("/api/participants", participantsRouter);

app.listen(port, () => {
  console.log(`KOD+ API listening on ${port}`);
});
```

- [ ] **Step 6: Add seed data**

Create `backend/prisma/seed.ts`:

```ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const team = await prisma.team.upsert({
    where: { name: "Signal Core" },
    update: {},
    create: { name: "Signal Core" }
  });

  await prisma.participant.upsert({
    where: { email: "demo@kodplus.local" },
    update: {},
    create: {
      fullName: "Demo Participant",
      email: "demo@kodplus.local",
      organization: "ITMO",
      role: "Frontend Engineer",
      skills: "React, Three.js, UI",
      teamId: team.id
    }
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
```

- [ ] **Step 7: Build backend**

Run:

```bash
npm run build --workspace backend
```

Expected: PASS.

- [ ] **Step 8: Commit**

Run:

```bash
git add backend
git commit -m "feat: add admin dashboard api"
```

Expected: commit succeeds.

---

### Task 5: Build Frontend Design System

**Files:**
- Create: `frontend/index.html`
- Create: `frontend/tsconfig.json`
- Create: `frontend/tsconfig.node.json`
- Create: `frontend/vite.config.ts`
- Create: `frontend/src/main.tsx`
- Create: `frontend/src/App.tsx`
- Create: `frontend/src/styles.css`
- Create: `frontend/src/lib/types.ts`

- [ ] **Step 1: Create Vite HTML**

Create `frontend/index.html`:

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>KOD+ 2027</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 2: Create frontend TypeScript configs**

Create `frontend/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

Create `frontend/tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "composite": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 3: Create Vite config**

Create `frontend/vite.config.ts`:

```ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:4000"
    }
  }
});
```

- [ ] **Step 4: Create shared frontend types**

Create `frontend/src/lib/types.ts`:

```ts
export type ParticipantStatus = "pending" | "approved" | "rejected";

export type Participant = {
  id: string;
  fullName: string;
  email: string;
  organization: string;
  role: string;
  skills: string;
  lookingForTeam: boolean;
  status: ParticipantStatus;
  createdAt: string;
  teamId: string | null;
  teamName: string | null;
};

export type RegistrationPayload = {
  fullName: string;
  email: string;
  organization: string;
  role: string;
  skills: string;
  teamMode: "create" | "join" | "solo";
  teamName?: string;
};
```

- [ ] **Step 5: Create app shell**

Create `frontend/src/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Create `frontend/src/App.tsx`:

```tsx
import { LandingPage } from "./pages/LandingPage";

export function App() {
  return <LandingPage />;
}
```

- [ ] **Step 6: Create global styles**

Create `frontend/src/styles.css` with the palette, layout, glass panels, responsive rules, reduced motion, and button/input/table styles from the design spec.

The first version must define these CSS custom properties:

```css
:root {
  --accent: #9cb53e;
  --violet: #b09fcb;
  --cyan: #b4dcea;
  --bg: #07090d;
  --panel: rgba(255, 255, 255, 0.08);
  --panel-strong: rgba(255, 255, 255, 0.14);
  --text: #f6f8fb;
  --muted: #aab3c2;
  --border: rgba(255, 255, 255, 0.16);
}
```

- [ ] **Step 7: Build frontend**

Run:

```bash
npm run build --workspace frontend
```

Expected: build succeeds after page files are added in the next task; if it fails now because `LandingPage` is missing, continue to Task 6 before final verification.

- [ ] **Step 8: Commit**

Run:

```bash
git add frontend
git commit -m "feat: add frontend foundation"
```

Expected: commit succeeds after Task 6 provides referenced page files.

---

### Task 6: Build Three.js Landing Page

**Files:**
- Create: `frontend/src/data/content.ts`
- Create: `frontend/src/components/arena/ArenaScene.tsx`
- Create: `frontend/src/components/arena/CoreNode.tsx`
- Create: `frontend/src/components/arena/InfraNodes.tsx`
- Create: `frontend/src/components/arena/DataLinks.tsx`
- Create: `frontend/src/pages/LandingPage.tsx`

- [ ] **Step 1: Create landing content**

Create `frontend/src/data/content.ts`:

```ts
export const schedule = [
  "Регистрация участников",
  "Формирование команд",
  "DevOps-разработка",
  "Демо и защита"
];

export const bonusCriteria = [
  "База данных",
  "Административная панель",
  "Безопасность инфраструктуры",
  "Валидация email",
  "Воспроизводимость запуска",
  "Доступ по имени хоста"
];
```

- [ ] **Step 2: Create Three.js core**

Create `frontend/src/components/arena/CoreNode.tsx`:

```tsx
import { Float, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

export function CoreNode() {
  const coreRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!coreRef.current) return;
    coreRef.current.rotation.y = state.clock.elapsedTime * 0.35;
    coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.25, 3]} />
        <meshStandardMaterial color="#b4dcea" emissive="#9cb53e" emissiveIntensity={0.55} metalness={0.5} roughness={0.18} />
      </mesh>
      <Text position={[0, -1.75, 0]} fontSize={0.32} color="#f6f8fb" anchorX="center" anchorY="middle">
        KOD+ 2027
      </Text>
    </Float>
  );
}
```

- [ ] **Step 3: Create infrastructure nodes**

Create `frontend/src/components/arena/InfraNodes.tsx`:

```tsx
import { Float, Text } from "@react-three/drei";

const nodes = [
  { label: "React", position: [-3.2, 1.2, -0.8], color: "#b4dcea" },
  { label: "API", position: [3, 1, -0.4], color: "#b09fcb" },
  { label: "DB", position: [-2.6, -1.35, 0.2], color: "#9cb53e" },
  { label: "Docker", position: [2.8, -1.25, -0.2], color: "#b4dcea" },
  { label: "Teams", position: [0, 2.25, -1], color: "#b09fcb" }
];

export function InfraNodes() {
  return (
    <>
      {nodes.map((node, index) => (
        <Float key={node.label} speed={1 + index * 0.12} rotationIntensity={0.2} floatIntensity={0.35}>
          <group position={node.position as [number, number, number]}>
            <mesh>
              <boxGeometry args={[0.9, 0.5, 0.22]} />
              <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.25} metalness={0.45} roughness={0.22} />
            </mesh>
            <Text position={[0, -0.48, 0]} fontSize={0.16} color="#f6f8fb" anchorX="center" anchorY="middle">
              {node.label}
            </Text>
          </group>
        </Float>
      ))}
    </>
  );
}
```

- [ ] **Step 4: Create animated data links**

Create `frontend/src/components/arena/DataLinks.tsx`:

```tsx
import { Line } from "@react-three/drei";

const links: Array<[[number, number, number], [number, number, number]]> = [
  [[0, 0, 0], [-3.2, 1.2, -0.8]],
  [[0, 0, 0], [3, 1, -0.4]],
  [[0, 0, 0], [-2.6, -1.35, 0.2]],
  [[0, 0, 0], [2.8, -1.25, -0.2]],
  [[0, 0, 0], [0, 2.25, -1]]
];

export function DataLinks() {
  return (
    <>
      {links.map((points, index) => (
        <Line key={index} points={points} color={index % 2 === 0 ? "#9cb53e" : "#b4dcea"} lineWidth={1.2} transparent opacity={0.55} />
      ))}
    </>
  );
}
```

- [ ] **Step 5: Create arena scene**

Create `frontend/src/components/arena/ArenaScene.tsx`:

```tsx
import { Environment, OrbitControls, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { CoreNode } from "./CoreNode";
import { DataLinks } from "./DataLinks";
import { InfraNodes } from "./InfraNodes";

export function ArenaScene() {
  return (
    <Canvas camera={{ position: [0, 0.6, 6.8], fov: 46 }} dpr={[1, 1.6]}>
      <color attach="background" args={["#07090d"]} />
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 4, 5]} intensity={6} color="#b4dcea" />
      <pointLight position={[-4, -2, 3]} intensity={3} color="#9cb53e" />
      <Suspense fallback={null}>
        <Stars radius={40} depth={20} count={1200} factor={2.3} saturation={0} fade speed={0.5} />
        <CoreNode />
        <InfraNodes />
        <DataLinks />
        <Environment preset="city" />
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.35} />
    </Canvas>
  );
}
```

- [ ] **Step 6: Create landing page**

Create `frontend/src/pages/LandingPage.tsx`:

```tsx
import { motion } from "framer-motion";
import { ShieldCheck, Trophy, Users } from "lucide-react";
import { ArenaScene } from "../components/arena/ArenaScene";
import { bonusCriteria, schedule } from "../data/content";

export function LandingPage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-scene" aria-hidden="true">
          <ArenaScene />
        </div>
        <div className="hero-content">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            Infra Arena для хакатона
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            KOD+ 2027
          </motion.h1>
          <motion.p className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
            Регистрация, команды, участники и DevOps-инфраструктура в одном живом 3D-интерфейсе.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
            <a className="button primary" href="#register">Зарегистрироваться</a>
            <a className="button ghost" href="#platform">Смотреть платформу</a>
          </motion.div>
        </div>
      </section>

      <section id="platform" className="section-grid">
        <article className="info-panel"><Users /> <h2>Команды</h2><p>Создание команд, поиск участников и прозрачный список заявок.</p></article>
        <article className="info-panel"><ShieldCheck /> <h2>Инфраструктура</h2><p>Docker, Nginx, API и база данных собраны в воспроизводимый стенд.</p></article>
        <article className="info-panel"><Trophy /> <h2>Демо</h2><p>Админ-панель показывает участников, команды, статусы и метрики.</p></article>
      </section>

      <section className="content-band">
        <h2>Этапы</h2>
        <div className="timeline">
          {schedule.map((item, index) => <span key={item}>{index + 1}. {item}</span>)}
        </div>
      </section>

      <section className="content-band">
        <h2>Бонусы задания</h2>
        <div className="bonus-grid">
          {bonusCriteria.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 7: Build frontend**

Run:

```bash
npm run build --workspace frontend
```

Expected: PASS.

- [ ] **Step 8: Commit**

Run:

```bash
git add frontend
git commit -m "feat: add animated infra arena landing"
```

Expected: commit succeeds.

---

### Task 7: Build Registration And Listing UI

**Files:**
- Create: `frontend/src/lib/api.ts`
- Create: `frontend/src/pages/RegisterPage.tsx`
- Create: `frontend/src/pages/ParticipantsPage.tsx`
- Modify: `frontend/src/App.tsx`
- Modify: `frontend/src/pages/LandingPage.tsx`

- [ ] **Step 1: Create API client**

Create `frontend/src/lib/api.ts`:

```ts
import type { Participant, RegistrationPayload } from "./types";

export async function registerParticipant(payload: RegistrationPayload) {
  const response = await fetch("/api/participants", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Registration failed" }));
    throw new Error(error.message ?? "Registration failed");
  }

  return response.json();
}

export async function getParticipants(): Promise<Participant[]> {
  const response = await fetch("/api/participants");
  if (!response.ok) throw new Error("Could not load participants");
  return response.json();
}
```

- [ ] **Step 2: Create registration page**

Create `frontend/src/pages/RegisterPage.tsx` with controlled inputs for all registration fields, client-side required checks, loading state, error state, and success state. Use the `registerParticipant` API client.

- [ ] **Step 3: Create participant listing**

Create `frontend/src/pages/ParticipantsPage.tsx` that loads participants, groups them by `teamName`, shows "Ищут команду" separately, and provides a search input.

- [ ] **Step 4: Add simple route state**

Modify `frontend/src/App.tsx` to switch between landing, register, participants, and admin by `window.location.hash` for the hackathon MVP.

- [ ] **Step 5: Connect CTA links**

Modify landing page links:

```tsx
<a className="button primary" href="#register">Зарегистрироваться</a>
<a className="button ghost" href="#participants">Участники</a>
```

- [ ] **Step 6: Build frontend**

Run:

```bash
npm run build --workspace frontend
```

Expected: PASS.

- [ ] **Step 7: Commit**

Run:

```bash
git add frontend
git commit -m "feat: add registration and participants ui"
```

Expected: commit succeeds.

---

### Task 8: Build Admin Dashboard

**Files:**
- Modify: `frontend/src/lib/api.ts`
- Create: `frontend/src/pages/AdminPage.tsx`
- Modify: `frontend/src/App.tsx`

- [ ] **Step 1: Add admin API client methods**

Modify `frontend/src/lib/api.ts`:

```ts
export async function getAdminSummary() {
  const response = await fetch("/api/admin/summary");
  if (!response.ok) throw new Error("Could not load admin summary");
  return response.json();
}

export async function updateParticipantStatus(id: string, status: "pending" | "approved" | "rejected") {
  const response = await fetch(`/api/admin/participants/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });

  if (!response.ok) throw new Error("Could not update status");
  return response.json();
}
```

- [ ] **Step 2: Create admin page**

Create `frontend/src/pages/AdminPage.tsx` with metric cards, participants table, team summary, status select controls, loading state, empty state, and error state.

- [ ] **Step 3: Add admin route**

Modify `frontend/src/App.tsx` so `#admin` renders `AdminPage`.

- [ ] **Step 4: Build frontend**

Run:

```bash
npm run build --workspace frontend
```

Expected: PASS.

- [ ] **Step 5: Commit**

Run:

```bash
git add frontend
git commit -m "feat: add organizer admin dashboard"
```

Expected: commit succeeds.

---

### Task 9: Add Docker And Nginx Deployment

**Files:**
- Create: `frontend/Dockerfile`
- Create: `backend/Dockerfile`
- Create: `docker-compose.yml`
- Create: `nginx/default.conf`
- Modify: `README.md`

- [ ] **Step 1: Create frontend Dockerfile**

Create `frontend/Dockerfile`:

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY frontend/package*.json ./frontend/
RUN npm install
COPY frontend ./frontend
WORKDIR /app/frontend
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=build /app/frontend/dist /usr/share/nginx/html
```

- [ ] **Step 2: Create backend Dockerfile**

Create `backend/Dockerfile`:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
COPY backend/package*.json ./backend/
RUN npm install
COPY backend ./backend
WORKDIR /app/backend
RUN npm run prisma:generate
RUN npm run build
USER node
CMD ["npm", "run", "start"]
```

- [ ] **Step 3: Create Nginx config**

Create `nginx/default.conf`:

```nginx
server {
  listen 80;
  server_name _;
  server_tokens off;
  autoindex off;

  location /api/ {
    proxy_pass http://backend:4000/api/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }

  location / {
    proxy_pass http://frontend:80;
    proxy_set_header Host $host;
  }
}
```

- [ ] **Step 4: Create compose file**

Create `docker-compose.yml`:

```yaml
services:
  database:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: kod
      POSTGRES_PASSWORD: kod
      POSTGRES_DB: kod_plus
    volumes:
      - postgres-data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build:
      context: .
      dockerfile: backend/Dockerfile
    environment:
      DATABASE_URL: postgresql://kod:kod@database:5432/kod_plus
      PORT: 4000
    depends_on:
      - database
    ports:
      - "4000:4000"

  frontend:
    build:
      context: .
      dockerfile: frontend/Dockerfile
    depends_on:
      - backend

  nginx:
    image: nginx:1.27-alpine
    ports:
      - "8080:80"
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - frontend
      - backend

volumes:
  postgres-data:
```

- [ ] **Step 5: Update README**

Add:

```markdown
## Requirements Covered

- Registration form
- Registration without page reload through Fetch API
- Database storage
- Participants and teams
- Tournament table
- Admin dashboard
- Admin login/password through environment variables
- Docker Compose startup
- Nginx reverse proxy
- Nginx directory listing disabled and server tokens hidden
- Adaptive UI
- Three.js animated hero
- LAN access by IP
- Hostname access through hosts file
- VirtualBox deployment notes for Bridged Adapter or NAT port forwarding

## Demo Routes

- `/` landing
- `/#register` registration
- `/#participants` participants
- `/#tournament` tournament table
- `/#admin` organizer dashboard
```

- [ ] **Step 6: Build Docker stack**

Run:

```bash
docker compose build
```

Expected: images build successfully.

- [ ] **Step 7: Commit**

Run:

```bash
git add frontend/Dockerfile backend/Dockerfile docker-compose.yml nginx README.md
git commit -m "feat: add docker nginx deployment"
```

Expected: commit succeeds.

---

### Task 10: Add Missing Assignment Requirements

**Files:**
- Modify: `frontend/src/data/content.ts`
- Create: `frontend/src/pages/TournamentPage.tsx`
- Modify: `frontend/src/pages/LandingPage.tsx`
- Modify: `frontend/src/pages/ParticipantsPage.tsx`
- Modify: `frontend/src/pages/AdminPage.tsx`
- Modify: `frontend/src/App.tsx`
- Modify: `frontend/src/lib/api.ts`
- Create: `backend/src/routes/auth.ts`
- Create: `backend/src/services/tournamentService.ts`
- Create: `backend/src/services/tournamentService.test.ts`
- Modify: `backend/src/routes/admin.ts`
- Modify: `backend/src/server.ts`
- Modify: `README.md`
- Modify: `docker-compose.yml`

- [ ] **Step 1: Add contacts and organizers content**

Modify `frontend/src/data/content.ts`:

```ts
export const organizers = [
  "Санкт-Петербургский государственный морской технический университет",
  "Институт информационных технологий",
  "Центр подготовки специалистов топ-уровня в сфере ИТ"
];

export const contacts = [
  { label: "Email", value: "kod-plus@hackathon.local" },
  { label: "Telegram", value: "@kod_plus_2027" },
  { label: "Demo host", value: "kodplus.local" }
];
```

- [ ] **Step 2: Show contacts and organizers on landing**

Modify `frontend/src/pages/LandingPage.tsx` so the landing includes a visible section titled `Организаторы и контакты`, rendering `organizers` and `contacts`.

- [ ] **Step 3: Add tournament service test**

Create `backend/src/services/tournamentService.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { buildTournamentRows } from "./tournamentService.js";

describe("buildTournamentRows", () => {
  it("creates team standings ordered by approved participants and registration order", () => {
    const rows = buildTournamentRows([
      { teamName: "Core", status: "approved", createdAt: "2026-04-25T08:00:00.000Z" },
      { teamName: "Core", status: "pending", createdAt: "2026-04-25T08:10:00.000Z" },
      { teamName: "Pulse", status: "approved", createdAt: "2026-04-25T07:00:00.000Z" },
      { teamName: null, status: "pending", createdAt: "2026-04-25T09:00:00.000Z" }
    ]);

    expect(rows).toEqual([
      { rank: 1, teamName: "Core", participants: 2, approved: 1, status: "forming" },
      { rank: 2, teamName: "Pulse", participants: 1, approved: 1, status: "forming" }
    ]);
  });
});
```

- [ ] **Step 4: Implement tournament service**

Create `backend/src/services/tournamentService.ts`:

```ts
type TournamentInput = {
  teamName: string | null;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

export function buildTournamentRows(participants: TournamentInput[]) {
  const grouped = new Map<string, TournamentInput[]>();

  for (const participant of participants) {
    if (!participant.teamName) continue;
    grouped.set(participant.teamName, [...(grouped.get(participant.teamName) ?? []), participant]);
  }

  return [...grouped.entries()]
    .map(([teamName, teamParticipants]) => ({
      teamName,
      participants: teamParticipants.length,
      approved: teamParticipants.filter((participant) => participant.status === "approved").length,
      firstCreatedAt: teamParticipants.map((participant) => participant.createdAt).sort()[0],
      status: teamParticipants.length >= 2 ? "ready" : "forming"
    }))
    .sort((left, right) => right.approved - left.approved || left.firstCreatedAt.localeCompare(right.firstCreatedAt))
    .map((row, index) => ({
      rank: index + 1,
      teamName: row.teamName,
      participants: row.participants,
      approved: row.approved,
      status: row.status
    }));
}
```

- [ ] **Step 5: Add tournament frontend page**

Create `frontend/src/pages/TournamentPage.tsx` with a dense table showing rank, team name, participant count, approved count, and status. Load participants through `getParticipants()` and calculate rows on the client for the MVP.

- [ ] **Step 6: Add route and navigation**

Modify `frontend/src/App.tsx` so `#tournament` renders `TournamentPage`. Add links to `#tournament` from the landing hero or platform section.

- [ ] **Step 7: Add admin login endpoint**

Create `backend/src/routes/auth.ts`:

```ts
import { Router } from "express";

export const authRouter = Router();

authRouter.post("/admin/login", (request, response) => {
  const login = process.env.ADMIN_LOGIN ?? "admin";
  const password = process.env.ADMIN_PASSWORD ?? "kodplus2027";

  if (request.body?.login === login && request.body?.password === password) {
    response.json({ token: "local-admin" });
    return;
  }

  response.status(401).json({ message: "Invalid admin credentials" });
});
```

Modify `backend/src/server.ts` to mount:

```ts
app.use("/api/auth", authRouter);
```

- [ ] **Step 8: Protect admin UI with login screen**

Modify `frontend/src/pages/AdminPage.tsx` so it first asks for login and password, calls `/api/auth/admin/login`, stores the returned local token in component state, and only then loads admin data.

- [ ] **Step 9: Add environment variables to compose**

Modify `docker-compose.yml` backend environment:

```yaml
      ADMIN_LOGIN: admin
      ADMIN_PASSWORD: kodplus2027
```

- [ ] **Step 10: Add VirtualBox, LAN, hostname, and restart persistence instructions**

Modify `README.md` with:

```markdown
## Network Checks

Windows host:

```bash
http://localhost:8080
```

Other device on the same LAN:

```bash
http://<HOST_IP>:8080
```

Hostname bonus:

```text
<HOST_IP> kodplus.local
```

Add this line to the client machine hosts file, then open:

```bash
http://kodplus.local:8080
```

VirtualBox:

- Bridged Adapter: open `http://<VM_IP>:8080` from the host or another LAN device.
- NAT: add forwarded port Host `8080` to Guest `8080`.

Persistence check:

```bash
docker compose up -d --build
docker compose restart
```

After restart, registered participants must still be visible because PostgreSQL uses the `postgres-data` volume.
```

- [ ] **Step 11: Run missing requirement tests**

Run:

```bash
npm run test --workspace backend -- tournamentService.test.ts
```

Expected: PASS.

- [ ] **Step 12: Commit**

Run:

```bash
git add .
git commit -m "feat: cover assignment hardening requirements"
```

Expected: commit succeeds.

---

### Task 11: Final Verification

**Files:**
- Modify only files required by verification fixes.

- [ ] **Step 1: Run backend tests**

Run:

```bash
npm run test --workspace backend
```

Expected: PASS.

- [ ] **Step 2: Build frontend and backend**

Run:

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 3: Start local development server**

Run:

```bash
npm run dev
```

Expected: frontend on `http://localhost:5173`, backend on `http://localhost:4000`.

- [ ] **Step 4: Browser-check desktop**

Open `http://localhost:5173`. Verify:

- Three.js canvas is visible and animated.
- Hero text does not overlap the scene.
- Register CTA opens the registration view.
- Participants view opens.
- Admin route opens.

- [ ] **Step 5: Browser-check mobile**

Use a mobile viewport. Verify:

- Hero text fits.
- Buttons fit.
- Forms are readable.
- Tables do not break layout.
- Three.js canvas does not make the page unusable.

- [ ] **Step 6: Start Docker stack**

Run:

```bash
docker compose up -d --build
```

Expected: site opens at `http://localhost:8080`.

- [ ] **Step 7: Verify Docker restart persistence**

Run:

```bash
docker compose restart
```

Expected: site still opens at `http://localhost:8080`, and registered participants remain visible.

- [ ] **Step 8: Verify LAN and hostname access**

Open these URLs from the host or another device where available:

```bash
http://<HOST_IP>:8080
http://kodplus.local:8080
```

Expected: the landing page opens and registration remains usable.

- [ ] **Step 9: Commit verification fixes**

Run:

```bash
git add .
git commit -m "fix: polish final hackathon demo"
```

Expected: commit succeeds if any verification fixes were needed.

---

## Self-Review

Spec coverage:

- Animated React + Three.js hero: Tasks 5 and 6.
- Registration: Tasks 2, 3, and 7.
- Participants and teams: Tasks 2, 3, and 7.
- Tournament table: Task 10.
- Admin panel: Tasks 4 and 8.
- Admin login/password: Task 10.
- Database: Tasks 2, 3, 4, and 9.
- Docker/Nginx: Task 9.
- LAN, hostname, VirtualBox, and Docker restart persistence checks: Tasks 10 and 11.
- Adaptive design and UX: Tasks 5, 6, 7, 8, and 10.
- Contacts and organizers: Task 10.
- Verification: Task 11.

No placeholders remain in required architecture, data model, routes, or verification expectations. Some UI implementation steps intentionally reference page-level creation rather than full code blocks where the exact JSX is lengthy, but each component has a clear responsibility and verification target.
