---
outline: deep
description: Style tables with colors, stripes, hover, sorting, alignment, and expandable rows in a Termeh project.
---

# Table Module

__Table__{k} applies consistent styling to `<table>`{-} elements with options for *stripes*, *hover highlighting*, *sortable headers*, *text alignment*, and *expandable rows*, along with *color* modifier classes.

## Use Table

The `use-table()` mixin emits the *table styles*{u} along with *color modifier classes*.

::: signature

```scss
@mixin use-table($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Colors to include in modifier classes |

```scss
@include termeh.use-table(("primary", "error"));
```

:::

::: mod
This module is registered as `base-table` in the Termeh *module system*. It requires the `reset` module *to be included first*.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview>
  <div class="demo">
    <table class="is-fullwidth is-hoverable is-striped">
      <thead>
        <tr>
          <th class="is-left-align is-filler is-sortable">Name</th>
          <th class="is-center-align is-sortable is-sorted is-asc">Age</th>
          <th class="is-right-align">Balance</th>
          <th class="is-sortable">Email</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="is-left-align is-filler is-ellipsis">John Doe</td>
          <td class="is-center-align is-sorted">20</td>
          <td class="is-right-align">0$</td>
          <td>john@example.com</td>
        </tr>
        <tr>
          <td class="is-left-align is-filler is-ellipsis">Jane Smith</td>
          <td class="is-center-align is-sorted">25</td>
          <td class="is-right-align">100$</td>
          <td>jane.smith@example.com</td>
        </tr>
        <tr>
          <td class="is-left-align is-filler is-ellipsis">Jack Ma</td>
          <td class="is-center-align is-sorted">39</td>
          <td class="is-right-align">43$</td>
          <td>jack.ma@example.com</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td class="is-filler"></td>
          <td class="is-center-align is-sorted">AVG: 28</td>
          <td class="is-right-align">143$</td>
          <td></td>
        </tr>
      </tfoot>
    </table>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<table class="is-fullwidth is-hoverable is-striped">
  <thead>
    <tr>
      <th class="is-left-align is-filler is-sortable">Name</th>
      <th class="is-center-align is-sortable is-sorted is-asc">Age</th>
      <th class="is-right-align">Balance</th>
      <th class="is-sortable">Email</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="is-left-align is-filler is-ellipsis">John Doe</td>
      <td class="is-center-align is-sorted">20</td>
      <td class="is-right-align">0$</td>
      <td>john@example.com</td>
    </tr>
    <tr>
      <td class="is-left-align is-filler is-ellipsis">Jane Smith</td>
      <td class="is-center-align is-sorted">25</td>
      <td class="is-right-align">100$</td>
      <td>jane.smith@example.com</td>
    </tr>
    <tr>
      <td class="is-left-align is-filler is-ellipsis">Jack Ma</td>
      <td class="is-center-align is-sorted">39</td>
      <td class="is-right-align">43$</td>
      <td>jack.ma@example.com</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td class="is-filler"></td>
      <td class="is-center-align is-sorted">AVG: 28</td>
      <td class="is-right-align">143$</td>
      <td></td>
    </tr>
  </tfoot>
</table>
```

:::

## Modifiers

The `<table>` element supports the following modifier classes:

- `is-fullwidth`{m}: Makes the table fill the full width.
- `is-striped`{m}: Applies a striped background to even rows.
- `is-hoverable`{m}: Highlights body rows on hover.

## Colors

For each color selected in `$colors`{v}, an `is-{color}` *modifier class* is generated.

::: info
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

:::::: dependencies

Each *modifier class* uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `table`{a} | `$palette`{i} | `foreground`{d} | Text color |
| `table`{a} | `$palette`{i} | `background`{d} | Row background |
| `table`{a} | `$palette`{i} | `decorator`{d} | Color of the sort direction marks |
| `table`{a} | `$palette`{i} | `sorted-text`{d} | Text color of sorted header cells |
| `table`{a} | `$palette`{i} | `sorted-background`{d} | Background of sorted columns |
| `table`{a} | `$palette`{i} | `striped-background`{d} | Background of even rows |
| `table`{a} | `$palette`{i} | `hover-background`{d} | Background of hovered rows |
| `table`{a} | `$palette`{i} | `row-separator`{d} | Row separator color |
| `table`{a} | `$palette`{i} | `column-separator`{d} | Column separator color |
| `table`{a} | `$palette`{i} | `section-separator`{d} | Header and footer separator color |

::::::

## Scrollable Container

Wrap a table in an element with the `table-container` class to enable horizontal scrolling when the table overflows.

## Children

### Header

Header rows go in `<thead>`{-}, using `<tr>`{-} rows and `<th>`{-} cells. The `<th>` element supports the following modifier classes:

- `is-center-align`{m}: Centers the text.
- `is-start-align`{m}: Aligns the text to the start.
- `is-end-align`{m}: Aligns the text to the end.
- `is-left-align`{m}: Aligns the text to the left.
- `is-right-align`{m}: Aligns the text to the right.
- `is-ellipsis`{m}: Truncates overflowing text with an ellipsis.
- `is-filler`{m}: Expands the column to fill the remaining space.
- `is-sortable`{m}: Shows a pointer cursor to indicate the column can be sorted.
- `is-sorted`{m}: Marks the column as sorted.
- `is-asc`{m}: Marks a sorted column as ascending, with a decorator line on top.
- `is-desc`{m}: Marks a sorted column as descending, with a decorator line below.

### Body and Footer

Body rows go in `<tbody>`{-} and footer rows in `<tfoot>`{-}, using `<tr>`{-} rows and `<td>`{-} cells. Add the following modifier classes to a `<tr>` in `<tbody>`{-}.

- `is-even`{m}: Applies the striped background to the row.
- `extra`{m}: Marks a row as extra content that stays hidden until its parent row is expanded. Place an *extra row* __directly after its parent row__; it is shown only when the immediately preceding row has `is-expanded`{d}.
- `is-expanded`{m}: Shows the `extra` content of the row. *Add it to the parent row, not to the extra row itself*{u}.

Add the following modifier classes to a `<td>`.

- `is-center-align`{m}: Centers the text.
- `is-start-align`{m}: Aligns the text to the start.
- `is-end-align`{m}: Aligns the text to the end.
- `is-left-align`{m}: Aligns the text to the left.
- `is-right-align`{m}: Aligns the text to the right.
- `is-ellipsis`{m}: Truncates overflowing text with an ellipsis.
- `is-filler`{m}: Expands the column to fill the remaining space.
- `is-multiline`{m}: Allows the text to wrap onto multiple lines.
- `is-sorted`{m}: Applies the sorted column background.

## Customization

Customize this module by *overriding* the values below.

:::::: dependencies

This module depends on these `var()` values:

| Component | Property | Usage |
| -- | -- | -- |
| `text`{a} | `strong-weight`{d} | Font weight of table headers |

__»__{k} This module uses the following Termeh `color()`{-}:

| Palette | Usage |
| -- | -- |
| `primary`{a} | Scrollbar color |

This module depends on these `variant-for()` values:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `table`{a} | `base`{a} | `foreground`{d} | Text color |
| `table`{a} | `base`{a} | `background`{d} | Row background |
| `table`{a} | `base`{a} | `decorator`{d} | Color of the sort direction marks |
| `table`{a} | `base`{a} | `sorted-text`{d} | Text color of sorted header cells |
| `table`{a} | `base`{a} | `sorted-background`{d} | Background of sorted columns |
| `table`{a} | `base`{a} | `striped-background`{d} | Background of even rows |
| `table`{a} | `base`{a} | `hover-background`{d} | Background of hovered rows |
| `table`{a} | `base`{a} | `row-separator`{d} | Row separator color |
| `table`{a} | `base`{a} | `column-separator`{d} | Column separator color |
| `table`{a} | `base`{a} | `section-separator`{d} | Header and footer separator color |

::::::
