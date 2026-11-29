---
description: Build responsive column layouts with configurable gaps and alignment in Termeh.
---

# Grid Module

> __Gaps__{data-type="gaps" title="This module supports gap modifiers"}
> __Responsive__{data-type="responsive" title="This module supports responsive modifiers"}

Termeh provides a __flexible grid layout__ with `.column` and `.break` children that wrap across rows. Column width can be set by *unit* or *fitted to content*, and the grid supports alignment, distribution, gap, and responsive modifier classes.

## Use Grid

The `use-grid` mixin emits the *__grid class__* and modifier classes for *gaps* and *responsive layouts*.

::: signature

```scss
@mixin use-grid($gaps: null, $breakpoints: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps` | *list\<string\>*, *"all"*, *null* | Gap names to generate modifier classes for |
| `$breakpoints` | *list\<string\>*, *"all"*, *null* | Breakpoint names to generate modifier classes for |

```scss
@include termeh.use-grid("all", "all");
```

:::

::: tip
This module is registered as `grid` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview height="5rem">
  <div class="demo">
    <div class="grid">
      <div class="column is-half">
        <div class="placeholder is-primary">Half-width column</div>
      </div>
      <div class="column">
        <div class="placeholder is-shade">Automatic column</div>
      </div>
      <div class="break"></div>
      <div class="column">
        <div class="placeholder is-shade">Automatic column</div>
      </div>
      <div class="column is-fit">
        <div class="placeholder is-primary">Fit to content</div>
      </div>
      <div class="column is-full">
        <div class="placeholder is-primary">Full column</div>
      </div>
      <div class="column">
        <div class="placeholder is-shade">Automatic column</div>
      </div>
      <div class="column">
        <div class="placeholder is-shade">Automatic column</div>
      </div>
      <div class="column">
        <div class="placeholder is-shade">Automatic column</div>
      </div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="grid">
  <div class="column is-half">Half-width column</div>
  <div class="column">Automatic column</div>
  <div class="break"></div>
  <div class="column">Automatic column</div>
  <div class="column is-fit">Fit to content</div>
  <div class="column is-full">Full column</div>
  <div class="column">Automatic column</div>
  <div class="column">Automatic column</div>
  <div class="column">Automatic column</div>
</div>
```

:::

## Modifiers

Add these modifier classes to the `.grid` element.

- `is-gapless`: Removes spacing between columns.
- `is-{name}-aligned`: Sets column alignment.
- `is-{name}-justified`: Sets column distribution.

::: alert
Available aligns are `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::: alert
Available justifies are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Gaps

The `$gaps` parameter generates `is-{gap}-gap` modifier classes from the gap names registered in your Termeh configuration. Each class sets the spacing between rows and columns.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Responsive Modifiers

The `$breakpoints` parameter generates responsive alignment, justification, and column width modifier classes for selected breakpoints. Use `is-{breakpoint}-{name}-aligned` and `is-{breakpoint}-{name}-justified` on the grid, or responsive width classes on its columns.

::: alert
Available breakpoints are `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

## Children

### Columns

Add `.column` to each grid column. Columns share the available row space by default.

- `is-half`: Sets the column width to half.
- `is-full`: Sets the column width to the full row.
- `is-fit`: Sizes the column to its content.
- `is-{n}-of-{total}`: Sets a fraction of the row using a registered grid unit.
- `is-{breakpoint}-half`, `is-{breakpoint}-full`, `is-{breakpoint}-fit`, and `is-{breakpoint}-{n}-of-{total}`: Apply the corresponding width at a selected breakpoint.

::: tip
By default, grid units are set to *5* and *12* (`termeh.define("grid", "units", (5, 12))`). This generates classes from `is-1-of-5` through `is-4-of-5`, and from `is-1-of-12` through `is-11-of-12`. Customize Termeh's global configuration with the units you need.
:::

### Break

Add `.break` as a direct child to force the following columns onto a new row.

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- Grid module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap` | `macro` | Default space between rows and columns |
| `grid` | `units` | Available column width units |

::::::
