---
description: Join child elements into a single row with the Termeh attacher layout.
---

# Attacher Module

**Attacher**{k} is a layout class that joins its children into a single connected row with options for *alignment* and *justification*, along with a *filler* and a *divider* child.

::: demo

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

## Usage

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

## Children

You can add these *classes* to the *direct children*{u} of the *attacher*:

- `.filler`{m}: Expands to fill the remaining space in the row.
- `.divider`{m}: Renders a vertical separator between siblings.

## Modifiers

The `.attacher`{c} element supports these modifier classes:

:::::: block Alignment Modifiers

For each available `align-items` option, the following modifier class is generated for `.attacher`{c}:

- `is-{$name}-aligned`{m}: Sets the vertical alignment of children.

::: alert
Available options: `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::::::

:::::: block Justification Modifiers

For each available `justify-content` option, the following modifier class is generated for `.attacher`{c}:

- `is-{$name}-justified`{m}: Sets the horizontal justification of children.

::: alert
Available options: `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

::::::

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block Dependencies

> This module depends on these `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `base`{a} | `separator`{d} | Background color of divider |

::::::
