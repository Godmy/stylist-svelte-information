# stylist-svelte-information

Source module extracted from stylist-svelte (afb6258628fba28b6a9bfec6b959f1ea9dd3e4ea).

Domains: `list`, `tree`, `table`, `compare`, `image`, `audio`, `video`, `notification`, `content`, `dashboard`.

`dashboard` owns dashboard organisms: the dashboard layout shell, the performance dashboard and the
status dashboard, together with their recipes, message catalogs and presets.

Interface text uses EN/RU message catalogs and the shared `LocaleProvider`. Changes to the
provider locale or database message overrides update labels without replacing user content.
The public translation seed includes these catalogs and can be exported to a translation database.

Article reader/editor labels, confirmation prompts, counts and block options are localized,
as are concept loading, fallback and selection messages. Pure article
functions `articleBlockLabel`, `createArticleBlock` and `checkArticleBlocks` accept a locale
and optional message overrides; their default locale remains `ru` for existing callers.
`ARTICLE_BLOCK_OPTIONS` preserves its Russian default labels; the editor resolves its current
labels from the provider. Authored article text, supplied data labels, server errors and story
sample content belong to their callers and are preserved.

`content` owns the shared article document, block reader and block editor. Image
dimensions and attribution belong to `image`; site routes, publishing, storage,
SEO and product relationships remain in application adapters.

`compare` holds side-by-side comparison: `comparison-card` (pros and cons, before and after) and
`comparison-table` (products by features). Both moved from `table` on 2026-12-26 and do not depend on it.

Database browsing (`database`) and the concept and catalog trees (`dictionary`) moved to
`modules/architecture` on 2026-12-26.

`chart` moved to `modules/visualization` ([stylist-svelte-visualization](https://github.com/Godmy/stylist-svelte-visualization)) on 2026-12-25.

Part of the shared stylist-svelte package. Development, indexing and sandbox integration are managed by the umbrella repository.
