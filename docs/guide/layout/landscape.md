---
description: Build scrollable rows with scroll snapping, gaps, and responsive alignment in Termeh.
---

# Landscape Module

**Landscape**{k} is a layout class that provides a scrollable row with *scroll snapping*, which can also be stacked into a vertical direction, with options for *alignment* and *distribution*, along with *gaps* and *breakpoints* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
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
</llm-exclude>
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

## Usage

The `use-landscape` mixin emits the `.landscape`{c} class along with its *modifiers*.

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

## Modifiers

The `.landscape`{c} class supports the following *modifier*{u} classes:

- `is-gapless`{m}: Removes gaps between children.
- `is-stacked`{m}: Stacks children in a vertical scroller.
- `is-mandatory`{m}: Always stops scrolling at a snap point.
- `is-center-snapped`{m}: Snaps children to the center.
- `is-end-snapped`{m}: Snaps children to the end.

:::::: block Alignment Modifiers

Each `align-items` option emits a modifier class:

- `is-{$name}-aligned`{m}: Sets the vertical alignment of children.

::: deps
Available options: `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::::::

:::::: block Justification Modifiers

Each `justify-content` option emits a modifier class:

- `is-{$name}-justified`{m}: Sets the horizontal justification of children.

::: deps
Available options: `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

::::::

:::::: block Gap Modifiers

Each gap passed to `$gaps`{v} emits a modifier class:

- `is-{$gap}-gap`{m}: Sets the gap between children to the specified value.

::: see
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

:::::: block Responsive Modifiers

Each breakpoint passed to `$breakpoints`{v} emits a modifier class:

- `is-{$breakpoint}-stacked`{m}: Stacks children vertically at the specified breakpoint.
- `is-{$breakpoint}-{$name}-aligned`{m}: Sets the vertical alignment of children at the specified breakpoint.
- `is-{$breakpoint}-{$name}-justified`{m}: Sets the horizontal distribution of children at the specified breakpoint.

::: deps
Available breakpoints: `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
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

> This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `primary`{a} | Accent color of the scrollbar |

::::::
