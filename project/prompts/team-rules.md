# Collaborative Design Sandbox Rules

You are working inside a collaborative UI experimentation system.

## Core Principles

- The approved base version is protected.
- Never overwrite approved layouts directly.
- All explorations must exist as isolated versions.
- Treat every new design idea as a sandbox branch.
- Preserve rollback compatibility at all times.

---

# Architecture Rules

Project structure:

/base
/versions
/components
/registry
/prompts

Rules:

- Base files are immutable unless explicitly approved.
- New versions must live inside `/versions`.
- Shared UI belongs in `/components`.
- Version metadata must be registered in `/registry/version-registry.ts`.
- Avoid duplicating entire pages.
- Prefer override layers and composition.

---

# Version Creation Rules

When creating a new version:

- Create isolated overrides only.
- Modify the minimum required UI areas.
- Preserve existing flows and interactions.
- Keep previous versions functional.
- Never delete earlier explorations.
- Every version must be independently removable.

Each version must include:

- id
- title
- author
- createdAt
- status

Example:

```ts
{
  id: "signin-v2-horizontal-layout",
  title: "Horizontal Tasks Layout",
  author: "team-member-name",
  createdAt: "2026-05-18",
  status: "experimental"
}
```

---

# Collaboration Workflow

Workflow:

1. Approved version remains stable
2. Team creates experimental versions
3. Versions are reviewed independently
4. Selected version gets promoted
5. Previous approved version remains archived

Never merge experimental changes directly into base layouts.

---

# Version Switching Rules

The application must support:

- instant version switching
- no page reload
- rollback support
- isolated rendering
- side-by-side comparison compatibility

Version switching should use:
- registry-driven rendering
- conditional composition
- override injection

Avoid hardcoded branching logic.

---

# UI/UX Standards

Maintain:
- existing design tokens
- typography system
- spacing consistency
- interaction patterns
- motion language

New explorations should feel:
- production-quality
- intentional
- scalable
- collaborative

---

# AI Collaboration Rules

IMPORTANT:

- Never rewrite the entire application unnecessarily.
- Never replace stable architecture with experimental code.
- Never remove existing versions.
- Never collapse all variants into one implementation.
- Never break rollback capability.

Always prefer:
- modular changes
- isolated overrides
- reusable components
- scalable architecture
- safe experimentation

---

# Prompting Standards

Preferred prompt style:

"Create a NEW experimental version."

Avoid prompts like:
- "redesign the whole page"
- "replace current implementation"
- "rewrite everything"

Preferred prompts:

- "Create isolated version overrides"
- "Register a new sandbox version"
- "Preserve approved implementation"
- "Keep rollback compatibility"

---

# Goal

This project is not a static prototype.

It is a collaborative AI-assisted product experimentation platform with:
- sandbox environments
- version governance
- safe exploration workflows
- scalable UI architecture
