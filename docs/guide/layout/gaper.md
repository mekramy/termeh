---
description: Arrange Termeh layout children in flexible rows or columns with spacing and responsive modifiers.
---

# Gaper Module

__Gaper__{k} is a layout class that arranges children in a row or column with consistent spacing, along with *gap* and *responsive* modifier classes.

## Use Gaper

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

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview height="3rem">
  <div class="demo">
    <div class="gaper is-auto">
      <div class="placeholder is-shade">Child</div>
      <div class="placeholder is-primary filler">Filler</div>
      <div class="divider"></div>
      <div class="placeholder is-shade">Child</div>
      <div class="gutter"></div>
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
  <div class="gutter"></div>
  <div>Child</div>
</div>
```

:::

## Modifiers

Add these modifier classes to the `.gaper` element:

- `is-auto`{m}: Applies the gap between children automatically.
- `is-gapless`{m}: Removes the gap between children.
- `is-stacked`{m}: Arranges children in a column.
- `is-stacked-reverse`{m}: Arranges children in a reversed column.

## Alignment and Justification

Use these modifier class patterns to align and distribute children:

- `is-{name}-aligned`{m}: Sets the vertical alignment of children.
- `is-{name}-justified`{m}: Sets the horizontal distribution of children.

::: alert
Available alignments are `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::: alert
Available justifications are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Gaps

For each gap selected in `$gaps`{v}, an `is-{gap}-gap`{m} *modifier class* is generated to set the spacing between children.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Responsive Modifiers

For each breakpoint selected in `$breakpoints`{v}, *responsive modifier classes* are generated for the following modifiers:

- `is-{breakpoint}-stacked`{m}: Stacks children vertically at the specified breakpoint.
- `is-{breakpoint}-stacked-reverse`{m}: Stacks children vertically in reverse order at the specified breakpoint.
- `is-{breakpoint}-{name}-aligned`{m}: Sets the vertical alignment of children at the specified breakpoint.
- `is-{breakpoint}-{name}-justified`{m}: Sets the horizontal distribution of children at the specified breakpoint.

::: alert
Available breakpoints are `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

## Children

### Filler

Add `.filler` to a child to make it fill the remaining space.

### Divider

Add `.divider` to an empty child to render a separator line.

### Gutter

Add `.gutter` to an empty child to add spacing without a visible separator. It is unavailable with `is-auto`.

## Customization

Customize this module by *overriding* the values below.

:::::: dependencies

This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `micro`{d} | Default space between items |

This module depends on these `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `base`{a} | `separator`{d} | Background color of divider |

::::::
