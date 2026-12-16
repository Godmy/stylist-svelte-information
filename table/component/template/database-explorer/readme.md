# Database explorer

The template composes `table-list-panel` and `data-table-shell`. Without props it uses
`table/const/object/database-example`. Pass `tables` for an in-memory snapshot or `src`
for a JSON endpoint returning `{ tables: DatabaseTable[] }`. Empty arrays stay empty;
remote errors never display example data. Switching tables resets filters and pagination.

`table/component/page/database-tables` defaults to `/api/database`, following the `src`
convention of `tree/component/molecule/concept`. The site's owner-only `/database` route
shows the same SQLite database as `/api/concepts`, including seeded localization and
catalog data. Each table snapshot includes up to 500 rows and its full row count.
Truncation is displayed explicitly. The page provides read-only browsing.
The page hides the redundant heading and fills the viewer with an even inset;
its sidebar and table scroll inside that viewport. The story uses the fullscreen layout.

Generate barrels and sandbox manifests with
`node modules/sandbox/tools/scripts/manifest.mjs` from the library root.
