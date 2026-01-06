# Research: Module 1 Tech Stack

**Status**: Completed

## Decision: Use Docusaurus for Content Framework

- **Decision**: The project will be built using the Docusaurus framework with the "classic" template. All content will be authored in Markdown.
- **Rationale**: This decision was driven by an explicit user requirement in the `/sp.plan` command and is mandated by the project constitution's "Technology Stack and Constraints" section, which specifies Docusaurus for the frontend/book.
- **Alternatives considered**:
  - **VitePress**: Another Vue-based static site generator. Rejected as it violates the project constitution.
  - **MkDocs**: A Python-based documentation generator. Rejected for the same reason.
  - **No framework (plain HTML/CSS)**: Rejected as it would not meet the "Automation-First" and "Reproducible Setup" principles, and would be significantly more work.
