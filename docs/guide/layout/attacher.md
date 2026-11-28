---
description: Join child elements into a single row with the Termeh attacher layout.
---

# Attacher Module

Termeh provides an __attacher layout__ that joins its children into one connected row. Children lose their *inner border radii* and *margins*, so they appear attached.

## Use Attacher

The `use-attacher` mixin emits the *__attacher class__* and modifier classes for *alignment* and *justification*.

```scss
@mixin use-attacher() {}
```

```scss
@include termeh.use-attacher();
```

::: tip
This module is registered as `attacher` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview height="3rem">
  <div class="demo">
    <div class="attacher">
      <div class="placeholder is-primary">Child</div>
      <div class="placeholder is-shade">Child</div>
      <div class="placeholder filler">Filler</div>
      <div class="divider"></div>
      <div class="placeholder">Last Child</div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="attacher">
  <div>Child</div>
  <div>Child</div>
  <div class="filler">Filler</div>
  <div class="divider"></div>
  <div>Last Child</div>
</div>
```

:::

## Modifiers

Add these modifier classes to the `.attacher` element.

- `is-{name}-aligned`: Sets the vertical alignment of children.
- `is-{name}-justified`: Sets the horizontal distribution of children.

::: alert
Available aligns are `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::: alert
Available justifies are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Children

### Filler

Add `.filler` to a child to make it take the remaining space in the row.

### Divider

Add `.divider` to an empty child to render a vertical separator line between children.

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- Attacher module uses the following Termeh `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `base` | `separator` | Background color of `.divider` |

::::::
