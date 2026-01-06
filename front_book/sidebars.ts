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
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain',
      items: [
        'module-3/chapter-1-isaac-sim',
        'module-3/chapter-2-isaac-ros',
        'module-3/chapter-3-nav2-humanoids',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'module-4/chapter-1-voice-to-action',
        'module-4/chapter-2-cognitive-planning-llms',
        'module-4/chapter-3-capstone-autonomous-humanoid',
      ],
    },
  ],
};

export default sidebars;