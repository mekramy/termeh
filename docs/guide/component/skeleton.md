---
description: Show animated loading placeholders for images, inputs, controls, text, separators, and blocks with skeleton modifier classes in a Termeh project.
---

# Skeleton Module

**Skeleton**{k} provides animated placeholders for *images*, *inputs*, *controls*, *text*, *separators*, and *blocks* with options for *size* and *aspect-ratio* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <div class="wrapper">
        <div class="skeleton is-image"></div>
        <div class="skeleton is-image is-rounded"></div>
        <div class="skeleton is-image is-large"></div>
        <div class="skeleton is-control"></div>
        <div class="skeleton is-control is-rounded"></div>
        <div class="skeleton is-separator"></div>
        <div class="skeleton is-input"></div>
        <div class="skeleton is-input is-rounded"></div>
        <div class="skeleton is-text"></div>
        <div class="skeleton is-text is-inline is-rounded"></div>
        <div class="skeleton is-block is-16-9"></div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="wrapper">
  <div class="skeleton is-image"></div>
  <div class="skeleton is-image is-rounded"></div>
  <div class="skeleton is-image is-large"></div>
  <div class="skeleton is-control"></div>
  <div class="skeleton is-control is-rounded"></div>
  <div class="skeleton is-separator"></div>
  <div class="skeleton is-input"></div>
  <div class="skeleton is-input is-rounded"></div>
  <div class="skeleton is-text"></div>
  <div class="skeleton is-text is-inline is-rounded"></div>
  <div class="skeleton is-block is-16-9"></div>
</div>
```

:::

## Usage

The `use-skeleton` mixin emits the `.skeleton`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-skeleton($sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$sizes`{v} | *[string]*{t}, *all*{t}, *null*{t} | Sizes to include in size modifier classes |

```scss
@include termeh.use-skeleton(("small", "large"));
```

:::

::: mod
This module is registered as `skeleton` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Modifiers

The `.skeleton`{c} class supports the following *modifier*{u} classes:

- `is-image`{m}: Makes a square placeholder for an image or avatar.
- `is-input`{m}: Makes a full-width placeholder with the height of an input.
- `is-control`{m}: Makes a placeholder with the height of a control and a fixed width of `6em`{-}.
- `is-text`{m}: Makes a full-width, thin placeholder for a line of text.
- `is-inline`{m}: Shortens a text placeholder to 75% of the width. Use it with `is-text`{-}.
- `is-separator`{m}: Makes a full-width, `1px`{-} placeholder line without animation.
- `is-block`{m}: Makes a full-width placeholder that keeps an *aspect ratio*. The ratio is square by default.
- `is-rounded`{m}: Rounds the corners of *image*, *input*, *control*, and *text placeholders*. Image placeholders become circles.

:::::: block Size Modifiers

Each size passed to `$sizes`{v} emits a modifier class:

- `is-{$size}`{m}: Sets the font size for the specified size.

::: see
See [Default Sizes](/guide/config/sizes) to learn about the sizes Termeh registers by default.
:::

::::::

:::::: block Ratio Modifiers

Each aspect ratio in the *skeleton ratios*{u} emits a modifier class:

- `is-{$x}-{$y}`{m}: Sets the aspect ratio for the specified block placeholder.

::::::

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `radius`{a} | `normal`{d} | Corner radius |
| `radius`{a} | `circle`{d} | Corner radius of rounded image placeholders |
| `radius`{a} | `rounded`{d} | Corner radius of rounded input, control, and text placeholders |
| `component`{a} | `height`{d} | Placeholder height |
| `component`{a} | `skeleton-opacity`{d} | Placeholder opacity |

> This module depends on these `value`:

| Component | Property | Usage |
| -- | -- | -- |
| `component`{a} | `skeleton-ratios`{d} | Aspect ratios for block placeholders |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `skeleton`{a} | `base`{a} | `background`{d} | Highlight color of the shimmer |
| ++ **Defaults To:** `variant("shade", "light")`{scss} | | | |

::::::
