---
description: Build scrollable rows with scroll snapping, gaps, and responsive alignment in Termeh.
---

# Landscape Module

> __Gaps__{data-type="gaps" title="This module supports gap modifiers"}
> __Responsive__{data-type="responsive" title="This module supports responsive modifiers"}

Termeh provides a __landscape layout__, a scrollable row with scroll snapping. It can be stacked into a vertical scroller, and supports snapping, alignment, distribution, gap, and responsive modifier classes.

## Use Landscape

The `use-landscape` mixin emits the *__landscape class__* and its *gap* and *responsive modifier classes*.

::: signature

```scss
@mixin use-landscape($gaps: null, $breakpoints: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps` | *list\<string\>*, *"all"*, *null* | Gap names to generate modifier classes for |
| `$breakpoints` | *list\<string\>*, *"all"*, *null* | Breakpoint names to generate modifier classes for |

```scss
@include termeh.use-landscape(("small", "medium"), "all");
```

:::

::: tip
This module is registered as `landscape` in the Termeh module system. It requires the `reset` module to be included first.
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

Add these modifier classes to the `.landscape` element.

- `is-gapless`: Removes the spacing between children.
- `is-stacked`: Arranges children in a vertical scroller.
- `is-mandatory`: Makes scrolling always stop at a snap point.
- `is-center-snapped`: Snaps children to the center instead of the start.
- `is-end-snapped`: Snaps children to the end instead of the start.

## Alignment and Justification

Use the following modifier class patterns to set alignment and distribution.

- `is-{name}-aligned`: Sets the alignment of children across the scroll direction.
- `is-{name}-justified`: Sets the distribution of children along the scroll direction.

::: alert
Available aligns are `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::: alert
Available justifies are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Gaps

The `$gaps` parameter generates `is-{gap}-gap` modifier classes from the gap names registered in your Termeh configuration. Each class sets the spacing between children.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Responsive Modifiers

The `$breakpoints` parameter generates responsive modifier classes for selected breakpoints. Use `is-{breakpoint}-stacked` to stack children at a breakpoint, and `is-{breakpoint}-{name}-aligned` or `is-{breakpoint}-{name}-justified` to change alignment or distribution.

::: alert
Available breakpoints are `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- Landscape module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap` | `micro` | Default space between items |

- Landscape module uses the following Termeh `color()`:

| Palette | Usage |
| -- | -- |
| `primary` | Accent color of the scrollbar |

::: error
Throw error if the *color* is not defined.
:::

::::::
