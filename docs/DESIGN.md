# BioModel Index interface guidelines

Start with the biological task. The largest item in a view should answer one question. Can I compare these models? Can this evaluation distinguish them? Where did the number come from?

## Layout

Use [Apple HIG layout](https://developer.apple.com/design/human-interface-guidelines/layout) for hierarchy, alignment and adaptation. Keep the site header, main content and footer on the same centered container. Group the task, metric, direction, chart, source and publication together. Keep filtering, comparison and export next to the results table.

All margin, padding and gap tokens derive from **one 4 CSS pixel unit**. Use multiples 1, 2, 3, 4, 5, 6, 8, 10, 11, 12, 14 and 16. Pair controls at 8, use 12–16 inside components and 24–32 between major groups. Use an 8 pixel control radius, a 16 pixel dialog radius and single pixel rules. Chart geometry, borders and focus rings are separate from spacing. This adapts the [Material grid guidance](https://developer.android.com/design/ui/mobile/guides/layout-and-content/grids-and-units) for the web.

| Viewport in CSS pixels | Grid | Page inset | Gutter | Navigation |
| --- | ---: | ---: | ---: | --- |
| Below 600 | 4 | 16 | 16 | Menu and field selector |
| 600–839 | 8 | 24 | 16 | Menu and field selector |
| 840–1199 | 12 | 32 | 24 | Tabs and compact search |
| 1200 and above | 12 | 48 minimum | 24 | Tabs and labeled search |

The grid uses [Material adaptive width classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes) as a starting point. At 1,600 and above keep the same 1,248 pixel content cap. Large tables retain their own keyboard-focusable scroll region. Charts respond to their container. At 959 pixels or less, show aligned numbers with horizontal bars. Three-column precision-sensitive charts switch at 1,120 pixels. Keep the same models, order, values and actions in both forms.

## Type and accessibility

Follow [Apple typography](https://developer.apple.com/design/human-interface-guidelines/typography) and [accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) principles. Use relative sizes with Inter and system Chinese fallbacks. The 16/24 body setting follows the [Material 3 type scale](https://developer.android.com/develop/ui/compose/designsystems/material3). These sizes are specific to the web interface.

| Role | Default size in CSS pixels | Weight |
| --- | --- | --- |
| Page title | 32, 30 on tablets, 26 on phones | 700 |
| Section | 20, 18 on phones | 600 |
| Subheading | 18 | 600 |
| Body | 16 | 400 |
| Table and controls | 14 | 400–500 |
| Compact values and context | 13 | 400–500 |

Use tabular numerals and right alignment for numbers. Keep chart values as text, including single-value cases. Keep best scores bold and preserve signs, units and ranking direction. Task names and source links should remain visible without hover.

Aim for 44 pixel primary controls and 48 on coarse pointers. Use real buttons, native inputs, a skip link, visible keyboard focus, active states and a single native dialog. Preserve row actions, selection and the [sortable table pattern](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/). Check text contrast against [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and test the five widths listed in the contribution guide. Automated checks alone cannot assess a complete screen reader or real-device experience.
