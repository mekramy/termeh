---
description: Remove border radii from elements so they attach to their neighbors in a Termeh project.
---

# Attachment Helper Module

**Attachment Helper**{k} provides modifier classes that remove *border radii* from selected sides or corners of adjacent elements.

## Usage

The `use-attachment-helper` mixin emits the *attached modifier classes*.

::: signature

```scss
@mixin use-attachment-helper() {}
```

```scss
@include termeh.use-attachment-helper();
```

:::

::: mod
This module is registered as `attachment-helper` in the Termeh module system.
:::

## Modifier Classes

Add these modifier classes to the element that should lose its radii. Radii are removed with logical properties, so the sides described below follow a left-to-right writing direction and are mirrored in right-to-left layouts.

### All Corners

| Class | Description |
| -- | -- |
| `is-attached`{m} | Removes all radii |

### Sides

Side modifier classes also stretch the element with `align-self`.

| Class | Description |
| -- | -- |
| `is-left-attached`{m} | Removes the right-side radii |
| `is-right-attached`{m} | Removes the left-side radii |
| `is-top-attached`{m} | Removes the bottom radii |
| `is-bottom-attached`{m} | Removes the top radii |

### Corners

| Class | Description |
| -- | -- |
| `is-left-top-attached`{m} | Removes the top-right, bottom-right, and bottom-left radii |
| `is-left-bottom-attached`{m} | Removes the top-right, bottom-right, and top-left radii |
| `is-right-top-attached`{m} | Removes the top-left, bottom-left, and bottom-right radii |
| `is-right-bottom-attached`{m} | Removes the top-left, bottom-left, and top-right radii |
| `is-top-left-attached`{m} | Removes the bottom radii and the top-right radius |
| `is-top-right-attached`{m} | Removes the bottom radii and the top-left radius |
| `is-bottom-left-attached`{m} | Removes the top radii and the bottom-right radius |
| `is-bottom-right-attached`{m} | Removes the top radii and the bottom-left radius |
