---
outline: deep
description: Style tables with colors, stripes, hover, sorting, alignment, and expandable rows in a Termeh project.
---

# Table Module

**Table**{k} applies consistent styling to HTML table elements with options for *stripes*, *hover highlighting*, *sortable headers*, *text alignment*, and *expandable rows*, along with *color* modifier classes.

::: tip
Wrap the table in an element with the `.table-container` class to make it horizontally scrollable when the table overflows.
:::

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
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
</llm-exclude>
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

## Usage

The `use-table` mixin emits the *table*{u} styles along with its *modifiers*.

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
This module is registered as `base-table` in the Termeh *module system* and requires the `reset` module *to be included first*.
:::

## Modifiers

The `table`{h} element supports the following *modifier*{u} classes:

- `is-fullwidth`{m}: Makes the table fill the full width.
- `is-striped`{m}: Applies a striped background to even rows.
- `is-hoverable`{m}: Highlights body rows on hover.

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color modifier class for the specified color.

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

::::::

The `th`{h} element supports the following *modifier*{u} classes:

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

::: warn
The `th` element should placed inside a `<tr>` row within the `<thead>` section of the table.
:::

The `tr`{h} element supports the following *modifier*{u} classes:

- `is-even`{m}: Applies the striped background to the row.
- `extra`{m}: Marks a row as hidden extra content, revealed when its parent row is expanded. Place it **directly after its parent row**.
- `is-expanded`{m}: Reveals the row's `extra` content. *Add it to the parent row, not the extra row*.

::: warn
The `tr` modifier classes are only supported on `<tbody>` rows.
:::

The `td`{h} element supports the following *modifier*{u} classes:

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

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block Dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `text`{a} | `strong-weight`{d} | Font weight of table headers |

> This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `primary`{d} | Scrollbar color |

> This module depends on these `variant-for()`:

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

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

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
