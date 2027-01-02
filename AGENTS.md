# kompetitif.dev

## Consistency with the sibling websites

Keep the Docusaurus setup of this website consistent with the ones in the sibling repositories, which are usually checked out next to this one:

- [kompetitif.id](https://github.com/kompetitif/kompetitif.id): `../kompetitif.id`, which the design is based on
- [TCFrame](https://github.com/kompetitif/tcframe): `../tcframe/web`
- [Judgels](https://github.com/kompetitif/judgels): `../judgels/web`

This covers the dependency versions, `docusaurus.config.ts`, `tsconfig.json`, the npm scripts, and the shared styles in `src/css/custom.css`. Differ only where this website needs something different.

- Before changing any of these, check how the siblings do it.
- When a change should apply to the siblings too, e.g. a Docusaurus upgrade, say so, but don't change the other repositories unless asked.
