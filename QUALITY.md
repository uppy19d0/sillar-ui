# Quality contract

Sillar UI treats accessibility, predictable behavior, and package weight as public API. A release must pass the same checks consumers run against the compiled npm package.

## Release gates

- Strict TypeScript validation and a production ESM build.
- Server-rendering smoke tests against the public `dist` entry point.
- Reviewed snapshots for composed public markup and the complete light/dark token contract.
- DOM interaction tests for focus management, keyboard navigation, dismissal, and controlled state.
- Automated axe checks with zero serious or critical violations in the covered examples.
- Browser-driven interaction checks in Chromium, Firefox, WebKit, and a mobile Chromium viewport.
- Reviewed light/dark visual snapshots with reduced-motion rendering for deterministic diffs.
- A dependency regression test that rejects every `@radix-ui/*` package and import.
- Per-module JavaScript budgets of 10 kB raw / 4 kB gzip, an aggregate 136 kB raw / 51.5 kB gzip ceiling across every emitted entry, and a 55.5 kB raw / 9.1 kB gzip CSS budget. The aggregate includes the four languages, which applications only load when they import `sillar-ui/locales`; individual module and CSS ceilings remain unchanged.
- Consumer build checks bundle Button (root and focused), TextField and FormErrorSummary with their runtime class utilities. Each fixture must stay below 18 kB gzip and exclude unrelated components; the root Button fixture may exceed the focused fixture by at most 1 kB. React peers, CSS and application code are excluded, so module budgets must not be presented as total application cost.
- Compatibility checks on React 18.3 and React 19.3.
- A production dependency audit at high severity before merge.
- Tokenless npm Trusted Publishing through GitHub OIDC with registry provenance.
- Immutable GitHub Action revisions, verified npm registry signatures, and an exact tag-to-package-version release guard.
- Weekly dependency maintenance, pull-request dependency review, and CodeQL analysis.

Automated accessibility checks find common failures; they do not certify every composition or consumer application. Components still need manual keyboard and assistive-technology testing when their content or behavior is changed.

## Interaction guarantees

Dialog isolates outside content, locks background scrolling, traps focus in the top layer, handles nested dialogs, closes with Escape, and restores focus. DropdownMenu implements directional navigation, Home/End, typeahead, disabled-item exclusion, collision-aware positioning, outside dismissal, and trigger focus restoration. Tabs supports horizontal and vertical navigation plus automatic and manual activation.

These behaviors follow the relevant [WAI-ARIA Authoring Practices patterns](https://www.w3.org/WAI/ARIA/apg/patterns/). Native HTML controls remain the default where the platform already provides the correct behavior.

## Supported baseline

- React and React DOM 18.2 or newer.
- Modern evergreen browsers with ES2022 modules and CSS custom properties.
- Server rendering without access to browser globals during render.
- Styling through the `slr-` class namespace and `--slr-*` custom properties.

Intentional markup or theme-token changes must update the reviewed snapshot with `npm run test:snapshots:update`. The regular test command remains read-only and fails when the compiled package diverges from that contract.

## Next quality milestones

The next quality milestone is a documented screen-reader matrix across VoiceOver, NVDA, and JAWS. Each new component must enter through the same release gates.
