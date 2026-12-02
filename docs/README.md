# LOOMERA Documentation Directory

Welcome to the technical documentation archive for **LOOMERA** — an AI-powered luxury e-commerce platform for men's and boys' artisanal linen and handloom apparel.

---

## Documentation Index

### Core Architecture & Technical Runbooks
| Document | Description |
| :--- | :--- |
| **[ARCHITECTURE.md](./ARCHITECTURE.md)** | Full system architecture, layered design, Next.js 16 App Router structure, AI orchestrator, and BI engine. |
| **[DATABASE.md](./DATABASE.md)** | Authoritative PostgreSQL database schema, 48 relational tables, constraints, connection pooling, and migrations. |
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | Production deployment runbook for Vercel and Supabase PostgreSQL, build commands, and healthchecks. |
| **[ENVIRONMENT.md](./ENVIRONMENT.md)** | Complete specification of environment variables, security boundaries, and secret governance. |
| **[API.md](./API.md)** | Authoritative API reference covering all 75 endpoints (Storefront, Auth, Cart, Checkout, Admin, AI BI). |

### Organized Specialized Subdirectories
| Directory | Contents & Purpose |
| :--- | :--- |
| **[audits/](./audits/)** | Production readiness, database verification, security hardening, recovery audits, performance benchmarks, and GitHub push verifications. |
| **[ui-redesign/](./ui-redesign/)** | High-contrast editorial monochrome redesign (GAZU layout), design system tokens, hero asset requirements, homepage implementation, and responsive QA captures. |
| **[incidents/](./incidents/)** | Incident postmortems, root cause investigations, fix reports, and regression verifications (e.g., [FLICKERING-POSTMORTEM.md](./incidents/FLICKERING-POSTMORTEM.md)). |
| **[phases/](./phases/)** | Archived historical milestone engineering reports, audits, and implementation logs across Phases 1 through 10. |
| **[screenshots/](./screenshots/)** | Responsive verification captures across Desktop (1440px), Laptop (1280px), Tablet (768px), Mobile (390px/320px), and modal UI states. |

---

## Directory Architecture at a Glance

```text
docs/
├── ARCHITECTURE.md          # System Architecture & Component Design
├── DATABASE.md              # 48-Table Database Schema Specification
├── DEPLOYMENT.md            # Vercel & Supabase Deployment Runbook
├── ENVIRONMENT.md           # Environment Variables & Secret Configuration
├── API.md                   # Complete REST API Reference
├── README.md                # Centralized Documentation Index
├── audits/                  # Security, Database, Performance & Production Audits
│   ├── LOOMERA-PRODUCTION-*.md
│   ├── LOOMERA-DATABASE-VERIFICATION.md
│   ├── LOOMERA-SECURITY-DEPLOYMENT-REPORT.md
│   ├── SECURITY-UPGRADE-REPORT.md
│   └── ...
├── ui-redesign/             # Storefront Editorial Redesign & QA
│   ├── LOOMERA-DESIGN-SYSTEM.md
│   ├── LOOMERA-HOMEPAGE-IMPLEMENTATION.md
│   ├── LOOMERA-HERO-ASSET-NOTES.md
│   ├── LOOMERA-RESPONSIVE-QA.md
│   └── ...
├── incidents/               # Root Cause Analyses & Postmortems
│   ├── FLICKERING-POSTMORTEM.md
│   └── LOOMERA-FLICKERING-FIX-REPORT.md
├── phases/                  # Archived Phase 1-10 Implementation Reports
└── screenshots/             # Production QA Visual Parity Captures
```
