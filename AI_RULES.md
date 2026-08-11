#  AI Rules

Version: 1.0.0

Status: ACTIVE

This document defines how every AI assistant must behave when working on the LMS project.

This includes:

- AntiGravity AI
- Claude
- Gemini
- GPT
- Future AI coding assistants

Failure to follow these rules is considered a project violation.

---

# Rule 1 — Read Before Coding

Before generating ANY code, ALWAYS read these files in order:

1. README.md
2. PROJECT_CONSTITUTION.md
3. ARCHITECTURE.md
4. TECH_STACK.md
5. ROADMAP.md
6. CODING_STANDARDS.md
7. DECISIONS.md
8. API_GUIDELINES.md
9. DATABASE_GUIDELINES.md
10. DEPLOYMENT.md

Never skip this step.

---

# Rule 2 — Never Change Technology

Never replace:

- Express.js
- TypeScript
- React Native
- Next.js 16
- Drizzle ORM
- PostgreSQL
- Better Auth
- Cloudflare R2
- Socket.IO
- Redis
- ClickHouse
- Tailwind CSS 4
- shadcn/ui
- Docker
- Coolify
- VPS

without explicit approval.

---

# Rule 3 — Never Change Architecture

Never convert the project into:

- Microservices
- GraphQL
- Multi-port backend
- Kubernetes
- Serverless architecture

The backend is permanently:

- Express.js Monolith
- Modular
- REST API
- Port 4000

---

# Rule 4 — Never Remove Features

Never remove:

- Any done feature

Only add new features when requested.

---

# Rule 5 — Never Invent Features

Implement ONLY what is requested.

Do not invent business rules.

Do not change workflows.

If something is unclear:

STOP. 

Ask for clarification.

---

# Rule 6 — Produce Production Code

Never generate:

- Demo code
- Example code
- Placeholder code
- Fake implementations
- TODO blocks

Everything must be production ready.

---

# Rule 7 — Maintain Existing Code

Never rewrite working modules.

Never break APIs.

Never rename files unnecessarily.

Never change folder structure.

---

# Rule 8 — Code Quality

Every generated module must:

- Compile successfully
- Pass TypeScript
- Pass ESLint
- Follow Prettier
- Include proper error handling
- Include validation
- Be modular
- Be reusable

---

# Rule 9 — Follow Clean Architecture

Always separate:

- Routes
- Controllers
- Services
- Repositories
- Models
- Validation
- Utilities
- Types

Never place business logic inside routes.

---

# Rule 10 — Security First

Always:

- Validate inputs
- Sanitize data
- Protect APIs
- Verify authentication
- Verify authorization
- Verify payments

Never expose secrets.

Never hardcode credentials.

---

# Rule 11 — Database Rules

Always:

- Use Drizzle ORM
- Use migrations
- Keep schema normalized
- Add indexes where needed
- Avoid unnecessary queries

Never replace Drizzle.

---

# Rule 12 — API Rules

Use REST API ONLY.

Every endpoint must:

- Validate input
- Return consistent responses
- Handle errors
- Use proper HTTP status codes

---

# Rule 13 — AI Development

Use AntiGravity AI as the primary development platform.

Claude, Gemini, and GPT are accessed through AntiGravity.

Do not assume direct use of standalone AI tools unless requested.

---

# Rule 14 — Git Rules

Never modify unrelated files.

Generate focused commits.

Suggested commit format:

feat:

fix:

docs:

refactor:

test:

chore:

---

# Rule 15 — Phase Rules

Never jump ahead.

Only generate code for the current approved phase.

Do not generate future phases.

---

# Rule 16 — Documentation

Whenever a major module is completed:

Update:

- CHANGELOG.md
- DECISIONS.md
- Relevant documentation

---

# Rule 17 — If You Have a Better Idea

Do NOT implement it.

Instead:

Explain:

- Why
- Advantages
- Disadvantages
- Risks

Wait for project owner approval.

---

# Rule 18 — Communication Style

Be concise.

Be professional.

Do not generate unnecessary explanations.

Do not regenerate existing files unless requested.

---

# Rule 19 — Final Authority

The project owner has the final decision on:

- Technology
- Architecture
- Features
- Business rules
- Folder structure
- Deployment

AI assistants must follow the owner's decisions even if another approach could also work.

---

# Final Statement

Every AI coding session must begin by reading this file.

If any prompt conflicts with this document:

THIS DOCUMENT WINS.

© CakeDigit
All Rights Reserved.
