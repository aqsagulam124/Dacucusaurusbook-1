# Data Model: Docusaurus Content Structure

**Status**: Draft

This document defines the structure of the content entities for the Docusaurus-based book. These are not database models but rather content structures that define how information is organized in Markdown files and directories.

## Entity: Module

-   **Description**: A logical grouping of related chapters, representing a major section of the book.
-   **Implementation**: A directory within the main `/docs` directory. For example, `/docs/module-1`.
-   **Attributes**:
    -   `title`: (String) The display name of the module, defined in the `sidebars.js` configuration.

## Entity: Chapter

-   **Description**: A single Markdown file representing a chapter of the book.
-   **Implementation**: A Markdown file (e.g., `ros-fundamentals.md`) within a module's directory.
-   **Attributes (defined in Markdown frontmatter)**:
    -   `id`: (String) A unique identifier for the document.
    -   `title`: (String) The main title of the chapter, displayed at the top of the page and in the sidebar.
    -   `sidebar_label`: (Optional String) A shorter label for the sidebar if the title is too long.

### Example Chapter File (`ros-fundamentals.md`):

```markdown
---
id: ros-fundamentals
title: 'ROS 2 Fundamentals'
sidebar_label: '1. ROS 2 Fundamentals'
---

# ROS 2 Fundamentals

(Content for the chapter goes here...)
```

## Entity: Sidebar Configuration

-   **Description**: Defines the navigation structure of the book.
-   **Implementation**: A JavaScript object exported from `sidebars.js`.
-   **Structure**: It's a hierarchical structure of categories and doc links.

### Example `sidebars.js`:

```javascript
module.exports = {
  mySidebar: [
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System',
      items: [
        'module-1/ros-fundamentals',
        'module-1/python-for-ros',
        'module-1/urdf-for-humanoids',
      ],
    },
    // ... other top-level items or modules
  ],
};
```
