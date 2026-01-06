# Research for Module 4: Vision-Language-Action (VLA)

## Docusaurus Sidebar Configuration

**Decision**: The new chapters for Module 4 will be added to the `front_book/sidebars.ts` file under a new category.

**Rationale**: The `sidebars.ts` file is the central configuration for the Docusaurus sidebar. Adding a new category for Module 4 is the standard and correct way to add a new module to the documentation.

**Alternatives considered**: None, as this is the only way to modify the Docusaurus sidebar.

**Implementation**:

A new category will be added to the `tutorialSidebar` object in `front_book/sidebars.ts`:

```typescript
{
  type: 'category',
  label: 'Module 4: Vision-Language-Action (VLA)',
  items: [
    'module-4/chapter-1-voice-to-action',
    'module-4/chapter-2-cognitive-planning-llms',
    'module-4/chapter-3-capstone-autonomous-humanoid',
  ],
}
```
