# Tree composition

`TreeComponent` renders one selectable node with arbitrary `children` or a typed
`content(node, depth, selected)` snippet. `TreeComposite` accepts exactly the same
`RecipeTreeComponent` and uses that shell to render descendants. Node identifiers
must be unique and stable across the whole tree.

Share a controller from `createTreeState(() => props)` across nodes. Keep that
controller above a conditional component replacement to preserve selection,
expansion and focus identity when replacing TreeComponent with TreeComposite.
Within Concept, keyed TreeComposite instances already keep identity when a leaf
acquires children. `selectedId` and `expandedIds` optionally control state externally;
`onSelect`, `onToggle` and `onExpandedChange` report requested changes.

Clicking content selects a node; the separate arrow expands it. Native controls,
editable content and `[data-tree-interactive]` retain their own behavior. Arrow
keys, Home, End, Enter and Space operate on focused tree nodes. Tab reaches editing
controls. Applications own editing data and persistence.

Concept is the root tree and owns the shared controller. It renders rows of the concept
tables (`concepts`: names, definitions and properties per language column, hierarchy by
`parentId`) or plain `nodes`. `locale` picks the column; `fallbackLocales` and then any
filled column are used when it is empty.

Catalog is a separate organism: it renders searchable catalog fields with its own
markup and reuses only `createTreeExpansionState`.

HTML content can inherit the existing `[data-html-skin]` skin; the tree shell uses
theme tokens and does not replace the HTML stylesheet.
