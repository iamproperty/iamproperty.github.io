---
name: page-based-acceptance-criteria
description: Write or revise a component's acceptance criteria using its rendered documentation page as the sole source, and place them in the page's Integration Test tab when available. Use for page-based criteria that reflect documented behavior and examples.
---

# Page-based acceptance criteria

1. Open the rendered component documentation page. For a local docs site, use its preview or dev server, or serve a temporary production build. Inspect the visible descriptions, examples, state labels, anatomy, and guidance on that page. Treat these as the only evidence. Keep implementation files, tests, raw example templates, other pages, and any existing criteria being replaced outside the evidence review.
2. Write concise, observable criteria. Name the relevant variant, state, interaction, or setting and the expected result. Preserve exact defaults and optionality where the page states them. Include visual or accessibility checks only when the page describes or illustrates them. If the page lacks details, limit the criteria to what it supports.
3. Use the project's existing documentation extension point. In the iamproperty docs, add the list to the component page using the Integration component's #criteria slot, which appears under Integration > Test. Locate the documentation insertion point after drafting. Keep unrelated documentation and component code intact.
4. Open the rendered page again and verify that the revised criteria are visible in the requested tab. Report page rendering and build checks separately from any actual component behavior tested.
