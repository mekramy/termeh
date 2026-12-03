---
outline: deep
description: Apply a minimal CSS reset and consistent base styles to a Termeh document.
---

# Reset Module

**Reset**{k} is a minimal stylesheet, based on *minireset.css*, that removes *browser defaults* and applies consistent base styles to the *document* and common HTML elements.

## Usage

The `use-reset()` mixin applies reset styles to the *document* and *common HTML elements*.

::: signature

```scss
@mixin use-reset() {}
```

```scss
@include termeh.use-reset();
```

:::

::: mod
This module is registered as `reset` in the Termeh *module system*.
:::

::: tip
Add this module as a *prerequisite*{u} in the required modules list of every module you define.
:::

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block Dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `document`{a} | `direction`{d} | Document text direction |
| `document`{a} | `min-width`{d} | Document minimum width |
| `gap`{a} | `micro`{d} | Space between list items |
| `gap`{a} | `macro`{d} | Space between blocks |
| `padding`{a} | `control`{d} | Padding for `<blockquote>`, `<code>`, and `<pre>` |
| `radius`{a} | `normal`{d} | Border radius of `<blockquote>` |
| `line-height`{a} | `normal`{d} | Document line height |
| `text`{a} | `font-family`{d} | Document font family |
| `text`{a} | `font-size`{d} | Document font size |
| `text`{a} | `font-weight`{d} | Document font weight |
| `text`{a} | `mono-family`{d} | Font family of `<code>` |
| `text`{a} | `mono-size`{d} | Font size of `<code>` |
| `text`{a} | `mono-weight`{d} | Font weight of `<code>` |
| `text`{a} | `small-size`{d} | Font size of `<small>`, `<sub>`, and `<sup>` |
| `text`{a} | `small-weight`{d} | Font weight of `<small>`, `<sub>`, and `<sup>` |
| `text`{a} | `strong-weight`{d} | Font weight of `<strong>`, `<b>`, and table headers |
| `text`{a} | `decorated-weight`{d} | Font weight of `<u>`, `<ins>`, `<s>`, and `<del>` |

> This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `primary`{d} | Selection background, scrollbar, and checkbox and radio accent color |

> This module depends on these `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `primary`{a} | `text`{d} | Link color |
| `primary`{a} | `foreground`{d} | Selection text color |
| `base`{a} | `foreground`{d} | Document text color |
| `base`{a} | `background`{d} | Document background color |
| `base`{a} | `surface`{d} | Background of blockquotes, code, and preformatted text |
| `base`{a} | `separator`{d} | Color of horizontal rules and list markers |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `text`{a} | `base`{a} | `small-text`{d} | Text color of `<small>`, `<sub>`, and `<sup>` |
| `text`{a} | `base`{a} | `strong-text`{d} | Text color of `<strong>`, `<b>`, and table headers |
| `text`{a} | `base`{a} | `decorated-text`{d} | Text color of `<u>`, `<ins>`, `<s>`, and `<del>` |

::::::
