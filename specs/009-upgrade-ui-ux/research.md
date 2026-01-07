# Research for UI/UX Upgrade for Docusaurus-based book_frontend

## Docusaurus Theme Customization Best Practices

**Decision**: The UI/UX upgrade will primarily leverage Docusaurus's built-in theming capabilities to ensure compatibility and maintainability. This involves a combination of configuration, CSS overrides, and potentially component swizzling/shadowing for deeper customization.

**Rationale**: Docusaurus provides a robust theming system designed to allow extensive customization without "ejecting" from the framework. Adhering to these best practices ensures that the upgraded UI/UX remains compatible with future Docusaurus updates and is easily maintainable by developers familiar with the framework.

**Approaches Considered**:

1.  **Configuration (`docusaurus.config.ts`)**:
    *   **Colors**: Define primary, secondary, and other color variables directly in `docusaurus.config.ts` to easily change the site's palette.
    *   **Custom CSS**: Point to a custom CSS file (e.g., `src/css/custom.css`) for global style overrides and new utility classes. This is ideal for typography adjustments, layout tweaks, and general styling.
2.  **CSS Modules (`styles.module.css`)**:
    *   Used by default for many Docusaurus components. Custom components can also leverage CSS Modules to scope styles and prevent conflicts.
3.  **Swizzling and Shadowing Components**:
    *   **Swizzling**: Ejecting a Docusaurus component into the user's project (`npm run swizzle @docusaurus/theme-classic [Component]`). This allows full control over the component's rendering logic. Use sparingly, as swizzled components are harder to update with Docusaurus new versions.
    *   **Shadowing**: Creating a new component with the same name as an existing Docusaurus component in `src/theme/` to override its default implementation. This is often preferred over swizzling for less invasive changes to component logic or templates.
    *   **Recommendation**: Prioritize CSS-based overrides (`custom.css`) for most styling needs. Use swizzling/shadowing only when component rendering logic or structure *must* be altered to achieve a specific UI/UX goal.

**Key Files for Customization**:
*   `docusaurus.config.ts`: For global theme options, color palette.
*   `src/css/custom.css`: For general CSS overrides and new styles.
*   `src/theme/`: For shadowing/swizzling Docusaurus components.

## Visual Regression Testing in Docusaurus Context

**Decision**: Implement a lightweight visual regression testing setup using Playwright to compare screenshots of key Docusaurus pages before and after UI/UX changes.

**Rationale**: Visual regression testing is crucial for UI/UX upgrades to catch unintended visual changes or layout shifts. Playwright offers a comprehensive and easy-to-use API for browser automation and screenshot comparison, making it suitable for a Docusaurus project.

**Approaches Considered**:

1.  **Manual Review**: Relying solely on human testers.
    *   *Pros*: Flexible, can identify subjective aesthetic issues.
    *   *Cons*: Time-consuming, prone to human error, difficult to scale.
2.  **Playwright/Cypress with Visual Testing Plugins**:
    *   *Pros*: Automated, efficient, can catch subtle pixel differences, integrates well into CI/CD.
    *   *Cons*: Initial setup overhead, potential for flaky tests due*to rendering inconsistencies (e.g., font loading, animation).
    *   **Recommendation**: Playwright's built-in screenshot capabilities and `expect().toMatchSnapshot()` function provide a good balance of power and simplicity for this project. Focus on critical pages (homepage, a few documentation pages, blog post) to keep the test suite manageable.

**Implementation Outline for VRT**:
1.  Set up Playwright in the `front_book` project.
2.  Define a set of "golden" screenshots of key pages (e.g., homepage, a documentation page, a blog post).
3.  After UI/UX changes, run Playwright tests to take new screenshots.
4.  Compare new screenshots against golden screenshots using Playwright's visual comparison tools.
5.  Report any discrepancies, allowing developers to approve intended changes or fix regressions.

This approach ensures the UI/UX upgrade maintains visual integrity and improves readability as intended.
