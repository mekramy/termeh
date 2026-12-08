---
outline: deep
description: Introduction to Termeh, a modern, responsive, and modular dependency-free Sass CSS framework, with installation, basic usage, and how it works.
---

# What Is Termeh?

Termeh is a **modern**{k}, **responsive**{k}, and **modular**{k} CSS framework for building scalable user interfaces. Written entirely in **Sass**{i} with **no external dependencies**.

It offers *ready-to-use components*, *responsive design* utilities, *themes*, *palette and color* utilities, *modifier* helpers, and *utility functions* and *mixins*, so teams can build consistent interfaces without writing the same styles again and again.

::: warn
Termeh *1.x.x* is **deprecated.**{k} Upgrade to *2.x.x*{u} or later.
:::

## Installation

::: code-group

```bash [npm]
npm install -D termeh
```

```bash [yarn]
yarn add termeh -D
```

```bash [pnpm]
pnpm add -D termeh
```

:::

## Usage

To get started, import Termeh into a **Sass**{k} file, *define your configuration*, *include the components* you need, and *output the CSS variables*.

```scss
@use "termeh";

// 1. Define values
@include termeh.define("text", "font-family", ("Ubuntu", "Verdana"));
@include termeh.define-palette("base", white);
@include termeh.define-palette("primary", #2196f3);
@include termeh.define-palette("success", #4caf50);

// Override values for the dark scheme
@include termeh.override-palette("dark", "base", #0d1b2a);
@include termeh.override-palette("dark", "primary", #5db1f7);

// 2. Include components
@include termeh.use-generic();
@include termeh.use-container();
@include termeh.use-button($colors: "all");
@include termeh.use-grid($gaps: ("mini", "normal", "large"));

// 3. Output variables for each scheme
:root {
  @include termeh.variables();
}

[data-scheme="dark"] {
  @include termeh.variables("dark");
}
```

## How Termeh Works

Termeh works in three steps:

1. **Define** your values.
2. Include the **components** you need.
3. Output the **CSS variables** for each scheme.

Components never hard-code *variables*{u}, *colors*{u}, *spacing*{u}, or *sizes*{u}. Instead, they read these values as **CSS variables**{k}. As a result, *switching* to another scheme restyles every component without recompiling or changing your own styles.

### Define Values

Termeh stores your design system in four token groups: *variables*{u}, *palettes*{u}, *gaps*{u}, and *sizes*{u}. Each group has a `define-*` mixin to *set a value* and an `override-*` mixin to *replace it* for a specific **scheme**{i}.

A **scheme** is a named theme, such as `dark`{d}. Values you define belong to the **default scheme**. A scheme only needs to override what is different, and everything else *falls back to the default value*{u}.

**Variables**{k} store *component-specific* values, such as a *font family* or a *border radius*. Each component has its own variables that control its appearance and behavior. *See the documentation of each component for the variables it uses*.

```scss
@mixin define($component, $property, $value);
@mixin override($scheme, $component, $property, $value);
```

**Palettes**{k} store the *colors* of your theme. Every theme needs a **base palette**{i}, which holds its main color and decides whether the theme is *light* or *dark*. Every other palette (*primary*, *success*, *error* and so on) is used to generate *modifiers*{u} such as `is-primary`{d}.

::: see
See [Palette Reference](/guide/reference/palette) for more details.
:::

```scss
@mixin define-palette($name, $color);
@mixin override-palette($scheme, $name, $color);
```

Each palette can have **variants**{k}, such as a *hover*{u} or a *surface*{u} shade. Define a variant yourself, or leave it out and let **resolvers**{i} generate it from the palette color. A variant can also be limited to a single component:

::: see
See [Resolvers](/guide/reference/resolver) for more details.
:::

```scss
@mixin define-variant($palette, $variant, $color);
@mixin override-variant($scheme, $palette, $variant, $color);

@mixin define-component-variant(
  $component, $palette, $variant, $color
);
@mixin override-component-variant(
  $scheme, $component, $palette, $variant, $color
);
```

**Gaps**{k} store *spacing values* shared by components, such as *padding*, *margin*, and *grid gaps*. Prefer the `em`{d} unit, so spacing scales with the font size of each component.

```scss
@mixin define-gap($name, $value);
@mixin override-gap($scheme, $name, $value);
```

**Sizes**{k} store *dimension values* shared by elements, such as *text*, *button*, *avatar*, and *icon*.

```scss
@mixin define-size($name, $value);
@mixin override-size($scheme, $name, $value);
```

### Use Components

Each `use-*`{i} mixin emits the styles of one component, such as `use-button` or `use-grid`. Many of them accept a list of *variations*{u}, such as `$colors`{i}, `$gaps`{i}, or `$sizes`{i}, and generate a *modifier class*{u} for each value.

::: tip
You can create your own components with `use-*` mixins that follow the same pattern as the built-in ones.

See [Extending Section](/guide/extending) for more details.
:::

### Output Variables

Termeh collects the values that your components use while they are included. Then `variables()` writes them as *CSS custom properties*. Include it in `:root` to output the default scheme, and pass a scheme name, such as `dark`{d}, to output that scheme under its own selector.

::: tip Tip
Call `variables()` after you include all your components, otherwise the values they use are not output.
:::
