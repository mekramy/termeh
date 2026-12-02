---
description: Build scrollable rows with scroll snapping, gaps, and responsive alignment in Termeh.
---

# Landscape Module

__Landscape__{k} is a layout class that provides a scrollable row with *scroll snapping*, which can also be stacked into a vertical direction, with options for *alignment* and *distribution*, along with *gaps* and *breakpoints* modifier classes.

## Use Landscape

The `use-landscape` mixin emits the *landscape class*{u} along with modifier classes for *gaps* and *breakpoints*.

::: signature

```scss
@mixin use-landscape($gaps: null, $breakpoints: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Gaps to include in modifier classes |
| `$breakpoints`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Breakpoints to include in modifier classes |

```scss
@include termeh.use-landscape(("small", "medium"), "all");
```

:::

::: mod
This module is registered as `landscape` in the Termeh *module system* and requires the `reset` module *to be included first*.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview height="5rem">
  <div class="demo">
    <div class="landscape is-mandatory">
      <div class="placeholder is-4x is-shade">Item 1</div>
      <div class="placeholder is-4x is-indigo">Item 2</div>
      <div class="placeholder is-4x is-shade">Item 3</div>
      <div class="placeholder is-4x is-indigo">Item 4</div>
      <div class="placeholder is-4x is-shade">Item 5</div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="landscape is-mandatory">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  <div>Item 4</div>
  <div>Item 5</div>
</div>
```

:::

## Modifiers

Add these modifier classes to the `.landscape` element:

- `is-gapless`{m}: Removes gaps between children.
- `is-stacked`{m}: Stacks children in a vertical scroller.
- `is-mandatory`{m}: Always stops scrolling at a snap point.
- `is-center-snapped`{m}: Snaps children to the center.
- `is-end-snapped`{m}: Snaps children to the end.
- `is-{name}-aligned`{m}: Aligns children across the scroll direction.
- `is-{name}-justified`{m}: Distributes children along the scroll direction.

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

- `is-{breakpoint}-stacked`{m}: Stacks children at the specified breakpoint.
- `is-{breakpoint}-{name}-aligned`{m}: Aligns children across the scroll direction at the specified breakpoint.
- `is-{breakpoint}-{name}-justified`{m}: Distributes children along the scroll direction at the specified breakpoint.

::: alert
Available breakpoints are `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

## Customization

Customize this module by *overriding* the values below.

:::::: dependencies

This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `micro`{d} | Default space between items |

This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `primary`{a} | Accent color of the scrollbar |

::::::
