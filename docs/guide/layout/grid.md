---
description: Build responsive column layouts with configurable gaps and alignment in Termeh.
---

# Grid Module

**Grid**{k} provides a flexible layout built from `.column`{-} and `.break`{-} children that wrap across rows, with options for *alignment* and *distribution*, along with *gaps* and *breakpoints* modifier classes.

::: tip Grid Units
Column width classes are generated from the *grid units* in your Termeh configuration.

By default, the units are `(5, 12)`, which generate classes from `is-1-of-5` to `is-4-of-5` and from `is-1-of-12` to `is-11-of-12`.

Change the configured units to generate the column sizes your project needs.
:::

::: demo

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

## Usage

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

## Children

You can add these *classes* to the *direct children*{u} of the *grid*:

- `column`{m}: A grid column. By default, columns share the available row space equally.
- `break`{m}: Forces the following columns onto a new row.

## Modifiers

The `.grid`{c} element supports these modifier classes:

- `is-gapless`{m}: Removes the spacing between columns.

The `.column`{c} element supports these modifier classes:

- `is-half`{m}: Sets the width to half the row.
- `is-full`{m}: Sets the width to the full row.
- `is-fit`{m}: Sizes the column to its content.
- `is-{$n}-of-{$total}`{m}: Sets the width to a fraction of the row, using a registered grid unit.

:::::: block Alignment Modifiers

For each available `align-items` option, the following modifier class is generated for `.grid`{c}:

- `is-{$name}-aligned`{m}: Sets the vertical alignment of children.

::: alert
Available options: `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::::::

:::::: block Justification Modifiers

For each available `justify-content` option, the following modifier class is generated for `.grid`{c}:

- `is-{$name}-justified`{m}: Sets the horizontal justification of children.

::: alert
Available options: `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

::::::

:::::: block Gap Modifiers

For each gap passed to the `$gaps`{v} parameter, the following modifier class is generated for `.grid`{c}:

- `is-{$gap}-gap`{m}: Sets the gap between rows and columns to the specified value.

::: alert
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

:::::: block Responsive Modifiers

For each breakpoint passed to the `$breakpoints`{v} parameter, the following *responsive modifier classes* are generated for the `.grid`{c}:

- `is-{$breakpoint}-{$name}-aligned`{m}: Sets the column alignment at the specified breakpoint.
- `is-{$breakpoint}-{$name}-justified`{m}: Sets the column distribution
- `is-{$breakpoint}-{$name}-of-{$total}`{m}: Sets the column width fraction at the specified breakpoint.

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
| `gap`{a} | `macro`{d} | Default space between rows and columns |

> This module depends on these `value()`:

| Component | Property | Usage |
| -- | -- | -- |
| `grid`{a} | `units`{d} | Available column width units |

::::::
