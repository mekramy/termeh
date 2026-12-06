---
description: Apply layout helper modifier classes for direction, clipping, radius, shadow, cursor, selection, locking, and scrolling in a Termeh project.
---

# Layout Helper Module

**Layout Helper**{k} provides common layout adjustments for *text direction*, *overflow clipping*, *radius and shadow*, *cursor and text selection*, and *scrolling*.

## Usage

The `use-layout-helper` mixin emits the *layout modifier classes*.

::: signature

```scss
@mixin use-layout-helper() {}
```

```scss
@include termeh.use-layout-helper();
```

:::

::: mod
This module is registered as `layout-helper` in the Termeh module system.
:::

## Modifier Classes

| Class | Description |
| -- | -- |
| `is-ltr`{m} | Forces left-to-right direction |
| `is-rtl`{m} | Forces right-to-left direction |
| `is-clipped`{m} | Hides overflowing content |
| `is-radiusless`{m} | Removes the border radius |
| `is-shadowless`{m} | Removes the box shadow |
| `is-clickable`{m} | Applies a pointer cursor and enables pointer events |
| `is-unselectable`{m} | Disables text selection |
| `is-selectable`{m} | Selects the whole text on a single click |
| `is-locked`{m} | Blocks pointer events and text selection, and sets the default cursor |
| `is-scrollable`{m} | Enables vertical scrolling with a themed scrollbar |

:::::: block dependencies

> This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `primary`{d} | Scrollbar accent color in `is-scrollable` |

::::::
