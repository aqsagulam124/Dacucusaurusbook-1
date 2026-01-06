# Quickstart: Adding Module 3 to the Project

**Status**: Draft

This guide provides the steps to add the "Module 3: The AI-Robot Brain" content to the existing Docusaurus project.

## Prerequisites

-   An existing Docusaurus project in the `front_book/` directory with Module 1 and 2 configured.

## 1. Create Module 3 Directory and Files

Create the new directory and the empty Markdown files for the chapters.

**PowerShell:**

```powershell
# Create the directory for Module 3
New-Item -ItemType Directory -Path "front_book/docs/module-3"

# Create the chapter files
New-Item -ItemType File -Path "front_book/docs/module-3/chapter-1-isaac-sim.md"
New-Item -ItemType File -Path "front_book/docs/module-3/chapter-2-isaac-ros.md"
New-Item -ItemType File -Path "front_book/docs/module-3/chapter-3-nav2-humanoids.md"
```

**Bash:**

```bash
# Create the directory for Module 3
mkdir -p front_book/docs/module-3

# Create the chapter files
touch front_book/docs/module-3/chapter-1-isaac-sim.md
touch front_book/docs/module-3/chapter-2-isaac-ros.md
touch front_book/docs/module-3/chapter-3-nav2-humanoids.md
```

## 2. Update the Sidebar

Open the `front_book/sidebars.ts` file and add the new "Module 3" category to the `tutorialSidebar` array.

**Example updated `sidebars.ts`:**

```javascript
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System',
      items: [
        'module-1/ros-fundamentals',
        'module-1/python-for-ros',
        'module-1/urdf-for-humanoids',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin',
      items: [
        'module-2/physics-simulation',
        'module-2/high-fidelity-environments',
        'module-2/simulated-sensors',
      ],
    },
    // Add the new module here
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain',
      items: [
        'module-3/chapter-1-isaac-sim',
        'module-3/chapter-2-isaac-ros',
        'module-3/chapter-3-nav2-humanoids',
      ],
    },
  ],
};

export default sidebars;
```

## 3. Verify the Changes

Run the development server to see the updated site structure.

```bash
cd front_book
npm start
```

The site will be available at `http://localhost:3000`. You should now see "Module 3" in the sidebar with its three new (empty) chapter pages.
