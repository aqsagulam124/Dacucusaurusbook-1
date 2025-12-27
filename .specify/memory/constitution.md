<!--
---
Sync Impact Report
---
Version change: 0.0.0 -> 1.0.0
Modified principles:
- Principle 1: New - Single Source of Truth
- Principle 2: New - Clear Technical Documentation
- Principle 3: New - Automation-First Workflow
- Principle 4: New - Public-First Deployment
- Principle 5: New - Constrained and Focused Chatbot
- Principle 6: New - Reproducible Setup
Added sections:
- Technology Stack and Constraints
- Success Criteria
Removed sections: None
Templates requiring updates:
- ✅ .specify/templates/plan-template.md
- ✅ .specify/templates/spec-template.md
- ✅ .specify/templates/tasks-template.md
Follow-up TODOs: None
-->
# AI-authored technical book + embedded RAG chatbot Constitution

## Core Principles

### I. Single Source of Truth
The canonical book content is the single, authoritative source for all derived outputs, including the RAG chatbot's knowledge base. All data flows from the book.

### II. Clear Technical Documentation
All content must be written for a technical developer audience. Documentation must be clear, concise, and actionable, covering setup, architecture, and deployment procedures.

### III. Automation-First Workflow
The content creation and deployment workflow must be maximally automated using Spec-Kit Plus and AI tooling. Manual steps should be documented and minimized.

### IV. Public-First Deployment
The primary output, the Docusaurus book, is always deployed publicly to GitHub Pages. The repository and its outputs are open to the public by default.

### V. Constrained and Focused Chatbot
The chatbot's functionality is strictly limited to answering questions based on the book's content. It must support queries against the full book as well as user-selected text snippets.

### VI. Reproducible Setup
The entire project, including the local development environment and production deployment, must be fully reproducible from the documentation. All dependencies and configurations must be explicitly defined.

## Technology Stack and Constraints

The project must adhere to the following technology stack:
- **Frontend/Book:** Docusaurus
- **Deployment:** GitHub Pages
- **Backend API:** FastAPI
- **Database:** Neon Postgres (Free Tier)
- **Vector Store:** Qdrant Cloud (Free Tier)
- **Chat Interface:** OpenAI ChatKit
- **Repository:** Public GitHub repository
- **Content:** All documentation must include code examples and diagrams where appropriate.

## Success Criteria

The project is considered successful when the following criteria are met:
- A live, deployed Docusaurus book and a functional, embedded RAG chatbot are publicly accessible.
- The chatbot provides responses with ≥95% accuracy, based on the book's content.
- A new developer can successfully set up the development environment and deploy the project using only the provided documentation.
- The user experience is polished, with clean navigation and intuitive interfaces for both the book and the chatbot.

## Governance

This Constitution supersedes all other practices and guidelines. Amendments require a documented proposal, review, and an explicit migration plan for any affected components. All development activities, code reviews, and architectural decisions must verify compliance with these principles.

**Version**: 1.0.0 | **Ratified**: 2025-12-27 | **Last Amended**: 2025-12-27