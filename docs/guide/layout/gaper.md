---
description: Arrange Termeh layout children in flexible rows or columns with spacing and responsive modifiers.
---

# Gaper Module

**Gaper**{k} is a layout class that arranges children in a row or column with consistent spacing, along with *gap* and *responsive* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<Preview height="3rem">
  <div class="demo">
    <div class="gaper is-auto">
      <div class="placeholder is-shade">Child</div>
      <div class="placeholder is-primary filler">Filler</div>
      <div class="divider"></div>
      <div class="placeholder is-shade">Child</div>
      <div class="placeholder is-shade">Child</div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="gaper is-auto">
  <div>Child</div>
  <div class="filler">Filler</div>
  <div class="divider"></div>
  <div>Child</div>
  <div>Child</div>
</div>
```

:::

## Usage

The `use-gaper` mixin emits the *gaper class*{u} along with modifier classes for *gaps* and *breakpoints*.

::: signature

```scss
@mixin use-gaper($gaps: null, $breakpoints: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Gaps to include in modifier classes |
| `$breakpoints`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Breakpoints to include in modifier classes |

```scss
@include termeh.use-gaper();
```

:::

::: mod
This module is registered as `gaper` in the Termeh *module system* and requires the `reset` module *to be included first*.
:::

## Children

You can add these *classes* to the *direct children*{u} of the *gaper*:

- `filler`{m}: Expands to fill the remaining space in the row or column.
- `divider`{m}: Renders a separator between siblings.
- `gutter`{m}: Adds spacing without a visible separator. *It is unavailable with `is-auto`*.

## Modifiers

The `.gaper`{c} element supports these modifier classes:

- `is-auto`{m}: Applies the gap between children *automatically*.
- `is-gapless`{m}: Removes the gap between children.
- `is-stacked`{m}: Arranges children in a column.
- `is-stacked-reverse`{m}: Arranges children in a reversed column.

:::::: block Alignment Modifiers

For each available `align-items` option, the following modifier class is generated for `.gaper`{c}:

- `is-{$name}-aligned`{m}: Sets the vertical alignment of children.

::: alert
Available options: `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::::::

:::::: block Justification Modifiers

For each available `justify-content` option, the following modifier class is generated for `.gaper`{c}:

- `is-{$name}-justified`{m}: Sets the horizontal justification of children.

::: alert
Available options: `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

::::::

:::::: block Gap Modifiers

For each gap passed to the `$gaps`{v} parameter, the following modifier class is generated for `.gaper`{c}:

- `is-{$gap}-gap`{m}: Sets the gap between children to the specified value.

::: alert
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

:::::: block Responsive Modifiers

For each breakpoint passed to the `$breakpoints`{v} parameter, the following *responsive modifier classes* are generated for the `.gaper`{c}:

- `is-{$breakpoint}-stacked`{m}: Stacks children vertically at the specified breakpoint.
- `is-{$breakpoint}-stacked-reverse`{m}: Stacks children vertically in reverse order at the specified breakpoint.
- `is-{$breakpoint}-{$name}-aligned`{m}: Sets the vertical alignment of children at the specified breakpoint.
- `is-{$breakpoint}-{$name}-justified`{m}: Sets the horizontal distribution of children at the specified breakpoint.

::: alert
Available breakpoints are `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

::::::

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block Dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `micro`{d} | Default space between items |

> This module depends on these `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `base`{a} | `separator`{d} | Background color of divider |

::::::
