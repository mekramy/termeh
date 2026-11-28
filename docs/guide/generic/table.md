---
outline: deep
description: Style tables with colors, stripes, hover, sorting, alignment, and expandable rows in a Termeh project.
---

# Table Module

> __Palette__{data-type="palette" title="This module supports palette modifiers"}

Termeh styles `table` elements with *separators*, *striped* and *hoverable* rows, *sortable headers*, *cell alignment*, *expandable rows*, and *color modifier classes* generated from your palettes.

## Use Table

The `use-table()` mixin emits the table styles and an `is-{color}` modifier class for each selected color.

::: signature

```scss
@mixin use-table($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors` | *list\<string\>*, *"all"*, *null* | Color names to add modifier classes for |

```scss
@include termeh.use-table(("primary", "error"));
```

:::

::: tip
This module is registered as `base-table` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview>
  <div class="demo">
    <table class="is-fullwidth is-hoverable is-stripped is-maroon">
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
<table class="is-fullwidth is-hoverable is-stripped is-maroon">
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

Add these modifier classes to the `table` element.

- `is-fullwidth`: Makes the table fill the full width.
- `is-stripped`: Applies the striped background to even body rows.
- `is-hoverable`: Highlights body rows on hover.

## Colors

The `$colors` parameter generates an `is-{color}` modifier class for each selected color, which recolors the table with that palette. Color names come from the palettes registered in your Termeh configuration.

:::::: block dependencies

Each generated color modifier class uses the following Termeh `variant-for()`, where `$palette` is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `table` | `$palette` | `foreground` | Text color |
| `table` | `$palette` | `background` | Row background |
| `table` | `$palette` | `decorator` | Color of the sort direction marks |
| `table` | `$palette` | `sorted-text` | Text color of sorted header cells |
| `table` | `$palette` | `sorted-background` | Background of sorted columns |
| `table` | `$palette` | `striped-background` | Background of even rows |
| `table` | `$palette` | `hover-background` | Background of hovered rows |
| `table` | `$palette` | `row-separator` | Row separator color |
| `table` | `$palette` | `column-separator` | Column separator color |
| `table` | `$palette` | `section-separator` | Header and footer separator color |

::::::

## Container

Wrap a table in `.table-container` to scroll it horizontally when it overflows.

## Children

### Header

Header rows go in `thead`, using `tr` rows and `th` cells. Add these modifier classes to a `th`.

- `is-center-align`: Centers the text.
- `is-start-align`: Aligns the text to the start.
- `is-end-align`: Aligns the text to the end.
- `is-left-align`: Aligns the text to the left.
- `is-right-align`: Aligns the text to the right.
- `is-ellipsis`: Truncates overflowing text with an ellipsis.
- `is-filler`: Expands the column to fill the remaining space.
- `is-sortable`: Shows a pointer cursor to indicate the column can be sorted.
- `is-sorted`: Marks the column as sorted.
- `is-asc`: Marks a sorted column as ascending, with a decorator line on top.
- `is-desc`: Marks a sorted column as descending, with a decorator line below.

### Body and Footer

Body rows go in `tbody` and footer rows in `tfoot`, using `tr` rows and `td` cells. Add these modifier classes to a `tr` in `tbody`.

- `is-even`: Applies the striped background to the row.
- `extra`: Marks a row as extra content that stays hidden until its row is expanded. An __extra row__ must be placed directly after its parent row, because it is shown only when the immediately preceding row has `is-expanded`.
- `is-expanded`: Shows the `extra` content of the row. __Add it to the parent row, not to the extra row itself__.

Add these modifier classes to a `td`.

- `is-center-align`: Centers the text.
- `is-start-align`: Aligns the text to the start.
- `is-end-align`: Aligns the text to the end.
- `is-left-align`: Aligns the text to the left.
- `is-right-align`: Aligns the text to the right.
- `is-ellipsis`: Truncates overflowing text with an ellipsis.
- `is-filler`: Expands the column to fill the remaining space.
- `is-multiline`: Allows the text to wrap onto multiple lines.
- `is-sorted`: Applies the sorted column background.

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- The table module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `text` | `strong-weight` | Font weight of table headers |

- The table module uses the following Termeh `color()`:

| Palette | Usage |
| -- | -- |
| `primary` | Scrollbar color |

::: error
Throw error if the *color* is not defined.
:::

- The table module uses the following Termeh `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `table` | `base` | `foreground` | Text color |
| `table` | `base` | `background` | Row background |
| `table` | `base` | `decorator` | Color of the sort direction marks |
| `table` | `base` | `sorted-text` | Text color of sorted header cells |
| `table` | `base` | `sorted-background` | Background of sorted columns |
| `table` | `base` | `striped-background` | Background of even rows |
| `table` | `base` | `hover-background` | Background of hovered rows |
| `table` | `base` | `row-separator` | Row separator color |
| `table` | `base` | `column-separator` | Column separator color |
| `table` | `base` | `section-separator` | Header and footer separator color |

::::::
