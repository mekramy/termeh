---
description: Display SVG and image icons that follow the text color, with outline, size, and color modifier classes, in a Termeh project.
---

# Icon Module

**Icon**{k} provides wrapper styles for `<img>`{-} and `<svg>`{-} icons that follow the text color, with an *outline* option, along with *colors* and *sizes* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <div class="center">
        <div class="gaper is-auto">
          <div class="icon is-shade"><!--@include: ../icon.svg--></div>
          <div class="icon is-primary is-medium"><!--@include: ../icon.svg--></div>
          <div class="icon is-green is-large"><!--@include: ../icon.svg--></div>
          <div class="icon is-error is-big"><!--@include: ../icon.svg--></div>
          <div class="icon is-maroon is-huge"><!--@include: ../icon.svg--></div>
          <div class="icon is-indigo is-massive"><!--@include: ../icon.svg--></div>
        </div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="gaper is-auto">
  <div class="icon is-shade">
    <svg viewBox="0 0 24 24">...</svg>
  </div>
  <div class="icon is-primary is-medium">
    <svg viewBox="0 0 24 24">...</svg>
  </div>
  <div class="icon is-green is-large">
    <svg viewBox="0 0 24 24">...</svg>
  </div>
  <div class="icon is-error is-big">
    <svg viewBox="0 0 24 24">...</svg>
  </div>
  <div class="icon is-maroon is-huge">
    <svg viewBox="0 0 24 24">...</svg>
  </div>
  <div class="icon is-indigo is-massive">
    <svg viewBox="0 0 24 24">...</svg>
  </div>
</div>
```

:::

## Usage

The `use-icon` mixin emits the `.icon`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-icon($colors: null, $sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |
| `$sizes`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Sizes to include in size modifier classes |

```scss
@include termeh.use-icon(("primary", "green"), ("small", "large"));
```

:::

::: mod
This module is registered as `icon` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `.icon`{c} class accepts the following *child*{u} elements:

- `img`{h}: A nested `<img>`{-} element is scaled down to fit inside the icon.
- `svg`{h}: A nested `<svg>`{-} element fills the icon width and is scaled down to fit.

## Modifiers

The `.icon`{c} class supports the following *modifier*{u} classes:

- `is-outline`{m}: Colors the SVG stroke with the icon color instead of its fill.

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color modifier class for the specified color.

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

::::::

:::::: block Size Modifiers

Each size passed to `$sizes`{v} emits a modifier class:

- `is-{$size}`{m}: Sets width and height for the given size.

::: see
See [Default Sizes](/guide/config/sizes) to learn about the sizes Termeh registers by default.
:::

::::::

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block Dependencies

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `accent`{d} | Icon color |

::::::
