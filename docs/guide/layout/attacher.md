---
description: Join child elements into a single row with the Termeh attacher layout.
---

# Attacher Module

__Attacher__{k} is a layout class that joins its children into a single connected row with options for *alignment* and *justification*, along with a *filler* and a *divider* child.

## Use Attacher

The `use-attacher` mixin emits the *attacher class*{u} along with modifier classes for *alignment* and *justification*.

```scss
@mixin use-attacher() {}
```

```scss
@include termeh.use-attacher();
```

::: mod
This module is registered as `attacher` in the Termeh *module system* and requires the `reset` module *to be included first*.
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

Add these modifier classes to the `.attacher` element:

- `is-{name}-aligned`{m}: Sets the vertical alignment of children.
- `is-{name}-justified`{m}: Sets the horizontal justification of children.

::: alert
Available alignments are `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::: alert
Available justifications are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Children

### Filler

Add `.filler` to a child to make it fill the remaining space in the row.

### Divider

Add `.divider` to an empty child to render a vertical separator between its siblings.

## Customization

Customize this module by *overriding* the values below.

:::::: dependencies

This module depends on these `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `base`{a} | `separator`{d} | Background color of divider |

::::::
