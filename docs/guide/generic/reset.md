---
outline: deep
description: Apply a minimal CSS reset and consistent base styles to a Termeh document.
---

# Reset Module

Termeh provides a __minimal reset__, based on *minireset.css*, that removes default margins, paddings, and list styles. It sets `border-box` sizing, makes images and videos responsive, and styles text, links, rules, quotes, code, tables, and lists from your configured values.

## Use Reset

The `use-reset()` mixin emits the reset styles for the document and common HTML elements.

::: signature

```scss
@mixin use-reset() {}
```

```scss
@include termeh.use-reset();
```

:::

::: tip
This module is registered as `reset` in the Termeh module system.
:::

::: warn
Add this module as a prerequisite in the required modules list of every module you define.
:::

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- The reset uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `document` | `direction` | Document text direction |
| `document` | `min-width` | Document minimum width |
| `gap` | `micro` | Space between list items |
| `gap` | `macro` | Space between blocks |
| `padding` | `control` | Padding for blockquote, code, and pre |
| `radius` | `normal` | Border radius of blockquotes |
| `line-height` | `normal` | Document line height |
| `text` | `font-family` | Document font family |
| `text` | `font-size` | Document font size |
| `text` | `font-weight` | Document font weight |
| `text` | `mono-family` | Font family of code and preformatted text |
| `text` | `mono-size` | Font size of code and preformatted text |
| `text` | `mono-weight` | Font weight of code and preformatted text |
| `text` | `small-size` | Font size of `small`, `sub`, and `sup` |
| `text` | `small-weight` | Font weight of `small`, `sub`, and `sup` |
| `text` | `strong-weight` | Font weight of `strong`, `b`, and table headers |
| `text` | `decorated-weight` | Font weight of `u`, `ins`, `s`, and `del` |

- The reset uses the following Termeh `color()`:

| Palette | Usage |
| -- | -- |
| `primary` | Selection background, scrollbar, and checkbox and radio accent color |

::: error
Throw error if the *color* is not defined.
:::

- The reset uses the following Termeh `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `primary` | `text` | Link color |
| `primary` | `foreground` | Selection text color |
| `base` | `foreground` | Document text color |
| `base` | `background` | Document background color |
| `base` | `surface` | Background of blockquotes, code, and preformatted text |
| `base` | `separator` | Color of horizontal rules and list markers |

- The reset uses the following Termeh `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `text` | `base` | `small-text` | Text color of `small`, `sub`, and `sup` |
| `text` | `base` | `strong-text` | Text color of `strong`, `b`, and table headers |
| `text` | `base` | `decorated-text` | Text color of `u`, `ins`, `s`, and `del` |

::::::
