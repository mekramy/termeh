---
description: Build responsive column layouts with configurable gaps and alignment in Termeh.
---

# Grid Module

__Grid__{k} provides a flexible layout built from `.column`{-} and `.break`{-} children that wrap across rows, with options for *alignment* and *distribution*, along with *gaps* and *breakpoints* modifier classes.

::: tip Grid Units
Column width classes are generated from the *grid units* in your Termeh configuration.

By default, the units are `(5, 12)`, which generate classes from `is-1-of-5` to `is-4-of-5` and from `is-1-of-12` to `is-11-of-12`.

Change the configured units to generate the column sizes your project needs.
:::

## Use Grid

The `use-grid` mixin emits the *grid class*{u} and modifier classes for *gaps* and *breakpoints*.

::: signature

```scss
@mixin use-grid($gaps: null, $breakpoints: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Gaps to include in modifier classes |
| `$breakpoints`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Breakpoints to include in modifier classes |

```scss
@include termeh.use-grid("all", "all");
```

:::

::: mod
This module is registered as `grid` in the Termeh *module system* and requires the `reset` module *to be included first*.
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

Add these modifier classes to the `.grid` element:

- `is-gapless`{m}: Removes the spacing between columns.
- `is-{name}-aligned`{m}: Sets the column alignment.
- `is-{name}-justified`{m}: Sets the column distribution.

::: alert
Available alignments: `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::: alert
Available justifications: `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Gaps

For each gap selected in `$gaps`{v}, an `is-{gap}-gap`{m} *modifier class* is generated to set the spacing between rows and columns.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Responsive Modifiers

For each breakpoint selected in `$breakpoints`{v}, *responsive modifier classes* are generated for the following modifiers:

- `is-{breakpoint}-{name}-aligned`{m}: Sets the column alignment at the specified breakpoint.
- `is-{breakpoint}-{name}-justified`{m}: Sets the column distribution at the specified breakpoint.
- `is-{breakpoint}-{name}-of-{total}`{m}: Sets the column width fraction at the specified breakpoint.

::: alert
Available breakpoints are `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

## Children

### Columns

Add `.column` to each grid column. By default, *columns share the available row space equally*{u}.

- `is-half`{m}: Sets the width to half the row.
- `is-full`{m}: Sets the width to the full row.
- `is-fit`{m}: Sizes the column to its content.
- `is-{n}-of-{total}`{m}: Sets the width to a fraction of the row, using a registered grid unit.

### Break

Add `.break` as a direct child to force the following columns onto a new row.

## Customization

Customize this module by *overriding* the values below.

:::::: dependencies

This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `macro`{d} | Default space between rows and columns |

This module depends on these `value()`:

| Component | Property | Usage |
| -- | -- | -- |
| `grid`{a} | `units`{d} | Available column width units |

::::::
