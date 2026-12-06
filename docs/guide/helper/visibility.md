---
description: Show or hide elements by screen width and touch capability with visibility modifier classes in a Termeh project.
---

# Visibility Helper Module

**Visibility Helper**{k} provides modifier classes that control element visibility across *screen widths* and *touch devices*, along with *visibility modifiers* for responsive layouts.

## Usage

The `use-visibility-helper` mixin emits the *visibility modifier classes* inside the *matching media queries*{u}.

::: signature

```scss
@mixin use-visibility-helper() {}
```

```scss
@include termeh.use-visibility-helper();
```

:::

::: mod
This module is registered as `visibility-helper` in the Termeh module system.
:::

## Breakpoints

Screen sizes use the Termeh media queries. With the default queries, they cover these widths:

| Name | Width |
| -- | -- |
| `mobile`{d} | Up to `767px`{-} |
| `tablet`{d} | `768px`{-} to `1023px`{-} |
| `desktop`{d} | `1024px`{-} to `1279px`{-} |
| `widescreen`{d} | `1280px`{-} to `1535px`{-} |
| `ultrawide`{d} | `1536px`{-} and wider |

::: see
See [Responsive Design Guide](/guide/reference/responsive) to learn about the responsive system in Termeh.
:::

## Modifier Classes

### Always Hidden

| Class | Description |
| -- | -- |
| `is-hidden`{m} | Hides the element on all screens |

### Hidden Below a Breakpoint

| Class | Description |
| -- | -- |
| `is-until-desktop-hidden`{m} | Hides the element on screens narrower than desktop |
| `is-until-widescreen-hidden`{m} | Hides the element on screens narrower than widescreen |
| `is-until-ultrawide-hidden`{m} | Hides the element on screens narrower than ultrawide |

### Hidden From a Breakpoint

| Class | Description |
| -- | -- |
| `is-mobile-hidden`{m} | Hides the element on mobile screens |
| `is-tablet-hidden`{m} | Hides the element on tablet screens and wider |
| `is-desktop-hidden`{m} | Hides the element on desktop screens and wider |
| `is-widescreen-hidden`{m} | Hides the element on widescreen screens and wider |
| `is-ultrawide-hidden`{m} | Hides the element on ultrawide screens |

### Hidden Within a Range

| Class | Description |
| -- | -- |
| `is-tablet-only-hidden`{m} | Hides the element on tablet screens only |
| `is-desktop-only-hidden`{m} | Hides the element on desktop screens only |
| `is-widescreen-only-hidden`{m} | Hides the element on widescreen screens only |

### Shown Only on a Breakpoint

| Class | Description |
| -- | -- |
| `is-mobile-only`{m} | Shows the element only on mobile screens |
| `is-tablet-only`{m} | Shows the element only on tablet screens |
| `is-desktop-only`{m} | Shows the element only on desktop screens |
| `is-widescreen-only`{m} | Shows the element only on widescreen screens |
| `is-ultrawide-only`{m} | Shows the element only on ultrawide screens |

### Touch Devices

| Class | Description |
| -- | -- |
| `is-touch-only`{m} | Shows the element only on touch devices |
| `is-touch-hidden`{m} | Hides the element on touch devices |
