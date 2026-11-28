---
outline: deep
description: Apply consistent typographic styles to h1 to h6 headings in a Termeh project.
---

# Heading Module

Termeh styles the `h1` to `h6` elements with *bold text*, a *font size* and *line height* for each level, and a *bottom margin*. Use it to get a clear heading hierarchy driven by your configured sizes.

## Use Heading

The `use-heading()` mixin emits the heading styles.

::: signature

```scss
@mixin use-heading() {}
```

```scss
@include termeh.use-heading();
```

:::

::: tip
This module is registered as `base-heading` in the Termeh module system. It requires the `reset` module to be included first.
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

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- The heading module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap` | `macro` | Bottom margin of headings |
| `line-height` | `large` | Line height of `h1` and `h2` |
| `line-height` | `medium` | Line height of `h3` and `h4` |
| `line-height` | `normal` | Line height of `h5` and `h6` |

- The heading module uses the following Termeh `size()`:

| Size | Usage |
| -- | -- |
| `massive` | Font size of `h1` |
| `huge` | Font size of `h2` |
| `big` | Font size of `h3` |
| `large` | Font size of `h4` |
| `medium` | Font size of `h5` |
| `normal` | Font size of `h6` |

::::::
