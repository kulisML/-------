# KOD+ 2027 Infra Arena Design

## Product Goal

Build a high-impact hackathon website for "KOD+ 2027" that combines a premium animated landing page with a working participant registration platform. The site must satisfy the assignment requirements from the provided photos: adaptive layout, public registration, data storage, participant/team lists, admin management, Docker-based infrastructure, and clear deployment through a single command.

## Core Concept

The product direction is "Infra Arena": a living DevOps arena where teams, participants, databases, Docker services, and infrastructure nodes are visualized as part of one digital competition system. The first impression should feel like entering a futuristic command center, while the user flow remains simple and practical.

## Visual Direction

Use a dark, polished interface with glass panels, 3D infrastructure nodes, team capsules, animated data lines, and a central KOD+ 2027 core. The palette uses corrected hex colors based on the user's request:

- Acid infrastructure accent: `#9cb53e`
- Soft violet layer: `#b09fcb`
- Icy cyan signal: `#b4dcea`
- Base colors: near-black graphite, deep blue-black, white text, muted gray borders

The visual style should avoid cheap neon clutter. Animations should feel premium: smooth, layered, responsive to scroll and pointer movement, and performant on normal laptops.

## User Experience

The first screen opens directly into the product, not a generic marketing page. It contains a full-bleed Three.js scene, the KOD+ 2027 name, a short offer, and clear actions: register, view teams, and open organizer panel.

The main user flow:

1. Visitor lands on the animated hero.
2. Visitor reads short sections about the hackathon, schedule, infrastructure, and bonuses.
3. Visitor registers as a participant.
4. Visitor either creates a team, joins an existing team, or marks themselves as looking for a team.
5. System stores the application and shows a confirmation state.
6. Organizer opens the admin panel and reviews participants, teams, and statistics.

The UX priority is "wow first, frictionless second": the site should impress immediately but never make the registration process confusing.

## Pages And Sections

### Landing Page

The landing page includes:

- Full-screen Three.js hero with animated infrastructure arena.
- Clear CTA buttons for registration and participant/team viewing.
- "About KOD+ 2027" section.
- "How the platform works" section explaining registration, teams, admin review, and infrastructure.
- Schedule section with hackathon steps.
- Contacts and organizers section.
- Bonus criteria section based on the assignment: database, admin panel, security, reproducibility, access by host, and adaptive design.
- Footer with local network/deployment hints for demonstration.

### Registration Page

The registration page contains a focused form:

- Full name
- Email
- University or organization
- Role or specialty
- Skills
- Team mode: create team, join team, or looking for a team
- Team name when creating or joining

After submit, the page shows a polished success state and the registered participant's team status.

### Teams And Participants Page

The public listing shows:

- Team cards
- Participants inside each team
- Separate "looking for a team" group
- Search and simple filters
- A tournament table with team names, participant counts, approval status, and registration order.

### Admin Panel

The admin panel is a local organizer dashboard:

- Metrics: total participants, total teams, participants without team, latest registrations
- Participant table
- Team table
- Status controls for review states
- Clean, dense layout suitable for repeated use

Authentication is required for the hackathon bonus version. Use a simple admin login/password stored in environment variables for the MVP.

## Three.js Experience

Use Three.js through React Three Fiber. The main 3D scene should include:

- Central animated KOD+ 2027 core
- Floating team capsules
- Infrastructure nodes representing frontend, API, database, Docker, and Nginx
- Animated data lines connecting nodes
- Subtle particles
- Pointer parallax
- Scroll-driven camera movement or object transformation

Performance constraints:

- The scene must not block registration.
- Use lazy loading for the 3D scene.
- Provide a reduced-motion fallback.
- Avoid huge model files. Use procedural geometry first, then small GLTF models only if useful.

## Data Model

The minimum data entities:

- Participant: id, fullName, email, organization, role, skills, teamId, lookingForTeam, createdAt, status
- Team: id, name, createdAt
- Admin status: pending, approved, rejected

Data can be stored in PostgreSQL or MySQL. For fastest reliable implementation, PostgreSQL is recommended.

## Architecture

Use a React application for the frontend and a small API server for registration and admin data. Recommended stack:

- Vite + React + TypeScript
- Three.js + React Three Fiber + Drei
- Framer Motion for UI transitions
- Node.js + Express for the API
- Prisma for database access
- PostgreSQL for storage
- Docker Compose for frontend, backend, database, and Nginx
- Nginx reverse proxy for one host entry point
- VirtualBox-friendly deployment notes for bridged networking or NAT with forwarded ports
- Hostname access through the host machine `hosts` file for the bonus requirement

## Error Handling

Forms should validate required fields before submit. The API should reject invalid email, duplicate email, missing team fields, and unsafe payloads. UI errors should be human-readable and shown near the form, not as browser alerts.

Admin data loading should show loading, empty, and error states.

## Accessibility And Responsiveness

The site must be usable on mobile and desktop. Three.js is decorative and should not be required to complete registration. Buttons, inputs, and tables must remain readable at mobile widths. The reduced-motion setting should disable heavy motion and keep the interface usable.

## Testing Strategy

Testing should cover:

- Registration validation
- API participant creation
- Team creation and join behavior
- Admin metrics calculation
- Admin login protection
- Tournament table calculation
- Frontend form submission behavior
- Basic smoke test for the landing page

Manual browser verification must include desktop and mobile viewport checks for layout, text fitting, nonblank Three.js canvas, Docker restart persistence, local host access, LAN IP access, and hostname access.

## Out Of Scope For First Version

The first version will not include real OAuth, email confirmation, live chat, scoring algorithms, or complex role-based permissions. These can be added after the hackathon requirements are met.
