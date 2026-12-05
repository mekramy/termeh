---
outline: deep
description: API reference for Termeh responsive styles, including screen breakpoints, device capabilities, user preferences, and printing.
---

# Responsive Design

Termeh provides a toolkit for **responsive styling**{k}, covering **screen sizes**, **device capabilities**, **user preferences**, and **printing**.

Every responsive mixin accepts a `@content`{scss} block, so normal CSS can be written inside it and Termeh adds the appropriate *media query*.

```scss
.menu {
  @include termeh.mobile() {
    display: block;
  }

  @include termeh.tablet() {
    display: flex;
  }

  @include termeh.prefers-reduced-motion() {
    transition: none;
  }
}
```

## Screen Size Mixins

The screen size mixins make styles target *named breakpoints*{u} and the ranges around them.

### Mobile

Applies styles on **mobile** screens.

```scss
@mixin mobile() {}
```

### Tablet

Applies styles on **tablet screens and wider**.

```scss
@mixin tablet() {}
```

### Tablet Only

Applies styles on **tablet screens only**.

```scss
@mixin tablet-only() {}
```

### Until Desktop

Applies styles on screens **narrower than desktop**.

```scss
@mixin until-desktop() {}
```

### Desktop

Applies styles on **desktop screens and wider**.

```scss
@mixin desktop() {}
```

### Desktop Only

Applies styles on **desktop screens only**.

```scss
@mixin desktop-only() {}
```

### Until Widescreen

Applies styles on screens **narrower than widescreen**.

```scss
@mixin until-widescreen() {}
```

### Widescreen

Applies styles on **widescreen screens and wider**.

```scss
@mixin widescreen() {}
```

### Widescreen Only

Applies styles on **widescreen screens only**.

```scss
@mixin widescreen-only() {}
```

### Until Ultrawide

Applies styles on screens **narrower than ultrawide**.

```scss
@mixin until-ultrawide() {}
```

### Ultrawide

Applies styles on **ultrawide screens and wider**.

```scss
@mixin ultrawide() {}
```

## Device Capability Mixins

Device capability mixins adapt styles to *touch capability*{u}, *screen resolution*{u}, and *screen orientation*{u}.

### Touch

Applies styles on **touch** devices (*do not support hover*).

```scss
@mixin touch() {}
```

### Non Touch

Applies styles on **non-touch** devices (*support hover*).

```scss
@mixin non-touch() {}
```

### Retina

Applies styles on **high-resolution** screens with a resolution of at least `2dppx`{d}.

```scss
@mixin retina() {}
```

### Portrait

Applies styles on screens in **portrait orientation**.

```scss
@mixin portrait() {}
```

### Landscape

Applies styles on screens in **landscape orientation**.

```scss
@mixin landscape() {}
```

### Pointer Fine

Applies styles on devices with a **fine pointer**, such as a *mouse* or *stylus*.

```scss
@mixin pointer-fine() {}
```

### Pointer Coarse

Applies styles on devices with a **coarse pointer**, such as *touch*{u}, *where larger targets are useful*.

```scss
@mixin pointer-coarse() {}
```

## User Preference Mixins

User preference mixins respond to the options configured by the *visitor's operating system*{u} or *browser*{u}.

### Prefers HDR

Applies styles on displays that support **high dynamic range** (HDR).

```scss
@mixin prefers-hdr() {}
```

### Prefers Dark

Applies styles when the user prefers a **dark color scheme**.

```scss
@mixin prefers-dark() {}
```

### Prefers Light

Applies styles when the user prefers a **light color scheme**.

```scss
@mixin prefers-light() {}
```

### Prefers Reduced Motion

Applies styles when the user prefers **reduced motion**. Use it to disable animations and transitions.

```scss
@mixin prefers-reduced-motion() {}
```

### Prefers More Contrast

Applies styles when the user prefers **more contrast**.

```scss
@mixin prefers-more-contrast() {}
```

### Prefers Less Contrast

Applies styles when the user prefers **less contrast**.

```scss
@mixin prefers-less-contrast() {}
```

## Print Mixins

The print mixins allow you to apply styles specifically for *printed documents*{u} or to *hide elements when printing*{u}.

### Print

Applies styles when **printing**.

```scss
@mixin print() {}
```

### Not Print

Applies styles when **not printing**. Use it for screen-only elements.

```scss
@mixin not-print() {}
```

## Media Queries

Returns a map of **media query names** and their **media query strings**{k}, *optionally filtered by name*.

This is useful for generating **responsive modifiers** for many screen ranges.

::: signature

```scss
@function media-queries($includes: null, $excludes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$includes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Query names to include |
| `$excludes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Query names to exclude |

```scss
.grid {
  @each $name, $query in termeh.media-queries($includes: "all") {
    @media #{$query} {
      &.is-#{$name}-stacked {
        flex-direction: column;
      }
    }
  }
}
```

:::

::: deps
Available options: `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

::: error
Throw error if `$includes` or `$excludes` is not *null*{t}, *all*{t}, or a *list*{t}.
:::

:::::: appendix

## Appendix

For custom breakpoint logic, the following functions and mixins work with *raw breakpoint values*{u} and *media query strings*{u}.

### Breakpoint

Returns the width of a *defined breakpoint*.

```scss
@function breakpoint($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined breakpoint |

::: deps
Available options: `tablet`, `desktop`, `widescreen`, and `ultrawide`.
:::

::: error
Throw error if `$name` is not a *string*{t} or *is not a defined breakpoint*.
:::

### From

Applies styles from a *defined breakpoint and up*{u}.

The content is wrapped in a `min-width` media query for the breakpoint, making this the natural tool for a **mobile-first**{k} workflow.

```scss
@mixin from($device) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$device`{v} | *string*{t} | The name of a defined breakpoint |

::: deps
Available options: `tablet`, `desktop`, `widescreen`, and `ultrawide`.
:::

::: error
Throw error if `$device` is not a *string*{t} or *is not a defined breakpoint*.
:::

### Until

Applies styles *below a defined breakpoint*{u}.

The content is wrapped in a `max-width` media query set `1px` below the breakpoint width, so it does not overlap with `from` for the same breakpoint.

```scss
@mixin until($device) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$device`{v} | *string*{t} | The name of a defined breakpoint |

::: deps
Available options: `tablet`, `desktop`, `widescreen`, and `ultrawide`.
:::

::: error
Throw error if `$device` is not a *string*{t} or *is not a defined breakpoint*.
:::

### Breakpoints

Returns a map of **breakpoint names** and their **widths**{k}. Use it to loop over every defined screen size.

```scss
@function breakpoints() {}
```

### Media Query

Returns the *media query string*{u} for a [defined query name](#media-queries).

```scss
@function media-query($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined media query |

::: deps
Available options: `until-ultrawide`, `until-widescreen`, `until-desktop`, `tablet`, `desktop`, `widescreen`, `ultrawide`, `mobile`, `tablet-only`, `desktop-only`, and `widescreen-only`.
:::

::: error
Throw error if `$name` is not a *string*{t} or *is not a defined media query*.
:::

::::::
