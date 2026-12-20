# 24HOURS --- Home Page Update Specification

## Scope

Implement the requested changes on the **Home Page / Landing Page
only**.

## Required changes

1.  Remove the large transparent cube from the home page completely:
    -   Remove its component/rendering from the home page.
    -   Remove its dashed outline, transparent background, decorative
        layers, and any reserved wrapper/container space.
    -   Ensure no empty gap remains where it used to appear.
2.  Preserve the existing home page design, content, and section order.
3.  Restyle every button on the home page using a consistent **Dark
    Purple** visual style that fits the 24HOURS brand.
    -   Keep readable text contrast.
    -   Include consistent hover, focus, active, and disabled states
        where applicable.
    -   Do not change buttons on other pages.
4.  Keep the **Open Platform** button and the **EN / AR** language
    switcher fully functional.
5.  Remove the **Speed** and **Goal Contributions** cards/metrics from
    the home page entirely, including any home-page-only layout space
    they occupy.
6.  Verify responsive presentation on both mobile and desktop.

## Strict constraints

-   Modify the home page only.
-   Do not modify the tournaments, teams, reports, search, or settings
    pages.
-   Do not delete or alter APIs, databases, backend functions,
    authentication, or navigation behavior.
-   Do not delete project files.
-   Preserve all existing functionality except for the explicitly
    requested home-page visual removals.
-   Identify and edit only the home page component(s) and the CSS/style
    files directly associated with the home page.
-   Avoid broad/global CSS changes. Prefer home-page-scoped selectors or
    component-level styles.
-   Do not remove shared components or shared styles if they are used
    elsewhere. If a shared button style must be overridden, scope the
    override to the home page.

## Implementation guidance

1.  Inspect the project structure and identify the actual home page
    entry/component and its directly related styles.
2.  Trace the transparent cube to the home-page component or
    home-page-specific decorative element. Remove the element and its
    associated layout wrapper/spacing without disturbing neighboring
    sections.
3.  Locate the Speed and Goal Contributions cards in the home-page
    render tree and remove only those home-page instances.
4.  Apply a cohesive Dark Purple palette to all home-page buttons. Use
    the project's existing design tokens if suitable; otherwise define
    narrowly scoped home-page tokens/styles. Do not recolor unrelated
    controls elsewhere in the site.
5.  Preserve the existing handlers, routes, and language-switching logic
    for Open Platform and EN / AR.
6.  Check mobile and desktop breakpoints for overflow, alignment,
    spacing, and section order.

## Validation checklist

-   [ ] The transparent cube is completely absent.
-   [ ] The cube's dashed border, transparent layers, wrapper, and empty
    reserved space are absent.
-   [ ] Existing home page sections remain in their original order.
-   [ ] All home-page buttons use the Dark Purple style consistently.
-   [ ] Open Platform still works.
-   [ ] EN / AR language switching still works.
-   [ ] Speed card/metric is absent from the home page.
-   [ ] Goal Contributions card/metric is absent from the home page.
-   [ ] Mobile layout is clean and responsive.
-   [ ] Desktop layout is clean and responsive.
-   [ ] No unrelated page or shared functionality has changed.
-   [ ] Build completes successfully.
-   [ ] TypeScript checks complete without errors.

## Required final report

After implementation, report: - The exact files changed. - A short
summary of each home-page-only change. - The build command and result. -
The TypeScript check command and result. - Confirmation that unrelated
pages, APIs, database, authentication, and navigation were not modified.

If a requested element cannot be located confidently, stop and report
the ambiguity rather than making speculative changes outside the home
page.
