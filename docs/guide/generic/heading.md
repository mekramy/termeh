---
outline: deep
description: Apply consistent typographic styles to h1 to h6 headings in a Termeh project.
---

# Heading Module

__Headings__{k} apply consistent typography to HTML headings from `<h1>`{-} to `<h6>`{-}, creating a clear visual hierarchy through *font size* and *line height*.

## Use Heading

The `use-heading()` mixin applies the *heading styles*{u}.

::: signature

```scss
@mixin use-heading() {}
```

```scss
@include termeh.use-heading();
```

:::

::: mod
This module is registered as `base-heading` in the Termeh *module system* and requires the `reset` module *to be included first*.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview>
  <div class="demo">
    <h1>Heading 1 – Has Massive Size</h1>
    <h2>Heading 2 – Has Huge Size</h2>
    <h3>Heading 3 – Has Big Size</h3>
    <h4>Heading 4 – Has Large Size</h4>
    <h5>Heading 5 – Has Medium Size</h5>
    <h6>Heading 6 – Has Normal Size</h6>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<h1>Heading 1 – Has Massive Size</h1>
<h2>Heading 2 – Has Huge Size</h2>
<h3>Heading 3 – Has Big Size</h3>
<h4>Heading 4 – Has Large Size</h4>
<h5>Heading 5 – Has Medium Size</h5>
<h6>Heading 6 – Has Normal Size</h6>
```

:::

## Customization

Customize this module by *overriding* the values below.

:::::: dependencies

This module depends on these `var()` values:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `macro`{d} | Bottom margin of headings |
| `line-height`{a} | `large`{d} | Line height of `<h1>` and `<h2>` |
| `line-height`{a} | `medium`{d} | Line height of `<h3>` and `<h4>` |
| `line-height`{a} | `normal`{d} | Line height of `<h5>` and `<h6>` |

This module depends on these `size()` values:

| Size | Usage |
| -- | -- |
| `massive`{a} | Font size of `<h1>` |
| `huge`{a} | Font size of `<h2>` |
| `big`{a} | Font size of `<h3>` |
| `large`{a} | Font size of `<h4>` |
| `medium`{a} | Font size of `<h5>` |
| `normal`{a} | Font size of `<h6>` |

::::::
