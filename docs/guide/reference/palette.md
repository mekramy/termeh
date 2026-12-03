---
outline: deep
description: API reference for Termeh palettes, including defining colors and variants, overriding them per scheme or component, writing resolvers, and reading colors as CSS variables.
---

# Color Palette

Termeh provides a **palette system**{k} for defining the colors of your theme and reading them back as **CSS variables**{k}. A palette is a named color, such as *primary* or *error*.

The special `base`{d} palette is the *main color of the theme*{u}: it is usually the *document background*, and it decides whether the theme is *light* or *dark*.

Each palette has **variants**{k}, which are colors derived from it for a specific purpose, such as *hover*, *light*, or *foreground*. A variant is found in this order:

1. An **explicitly defined** variant color. If you defined one, it is used and no resolver runs.
2. A color created by a [resolver](/guide/reference/resolver).
3. The **fallback** value passed by the component to *getter functions*.

A **resolver**{i} is a function that builds a variant from the *palette color*{u} and the *base color*{u}. You can **add as many resolvers as you need**, *globally*{u} or for a *single component*{u}, so every project and component can reshape its colors without touching Termeh itself. See [resolvers](/guide/reference/resolver) for the full explanation.

All getters that return a **CSS variable**{k} also register the *base color*{u}, the *variant*{u}, and *every scheme overrides*{u}, so a color changes automatically when the active scheme changes.

::: info
See [Default Colors](/guide/config/colors) for the palettes, variants, and resolvers that Termeh registers by default.
:::

::: warn Warning
Avoid the default sass color functions. Use `termeh.mix` to blend two colors and `termeh.alpha` to change a color's opacity.
:::

## General Variants

Termeh creates the following **general variants**{k} out of the box with its *default resolvers*, so you can read them with `variant()` right away. You can replace any of them with `define-variant()` or add new ones with your own **resolver**{i}.

The `base`{d} palette has these variants:

- `foreground`{m} - Default foreground.
- `background`{m} - The background color of document.
- `separator`{m} - The color of borders and dividers.
- `surface`{m} - A slightly different background for raised areas, such as cards.
- `surface-hover`{m} - The hover state of the surface variant.
- `disabled-border`{m} - The border color of disabled elements.
- `disabled-foreground`{m} - The text color of disabled elements.
- `disabled-background`{m} - The background color of disabled elements.

Every **other palette**{k} has these variants:
  
- `text`{m} - The text color of the palette on a plain background.
- `foreground`{m} - The text color used on top of the palette color.
- `decorator`{m} - A decorative accent of the palette, such as borders and small details.
- `hover`{m} - The hover state of the palette color.
- `light`{m} - A soft tinted background of the palette color.
- `light-hover`{m} - The hover state of the light variant.
- `muted`{m} - A subdued, less saturated text color of the palette color.
- `muted-hover`{m} - The hover state of the muted variant.

## Define Palette

*Sets* or *replaces* a named palette.

::: signature

```scss
@mixin define-palette($name, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The unique name for the palette |
| `$color`{v} | *color*{t} | The palette color |

```scss
@include termeh.define-palette("base", white);
@include termeh.define-palette("primary", #2196f3);
@include termeh.define-palette("error", #c00021);
```

:::

::: error
Throw error if `$name` is not a *string*{t} or `$color` is not a *color*{t}.
:::

## Override Palette

*Sets* or *replaces* the color of a *defined palette*{u} for a **specific scheme**.

::: signature

```scss
@mixin override-palette($scheme, $name, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$name`{v} | *string*{t} | The name of a defined palette to override |
| `$color`{v} | *color*{t} | The palette color for the scheme |

```scss
@include termeh.override-palette("dark", "base", #0d1b2a);
@include termeh.override-palette("dark", "primary", #6fb4ed);
@include termeh.override-palette("dark", "error", #b94e5f);
```

:::

::: warn
*Override* the `base` palette for every scheme you add. Variants are resolved for a scheme only when it overrides `base`, because the base color decides whether the scheme is *light* or *dark*.
:::

::: error
Throw error if `$scheme` or `$name` is not a *string*{t}, `$color` is not a *color*{t}, or `$name` is *not a defined palette*.
:::

## Define Variant

*Sets a fixed variant color* for a *defined palette*{u}. A fixed color is used as is, and *resolvers are never called for it*.

::: signature

```scss
@mixin define-variant($name, $variant, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined palette |
| `$variant`{v} | *string*{t} | The name of the variant |
| `$color`{v} | *color*{t} | The color of the variant |

```scss
@include termeh.define-variant("base", "surface", #f8f9fa);
@include termeh.define-variant("primary", "hover", #1976d2);
```

:::

::: error
Throw error if `$name` or `$variant` is not a *string*{t}, `$color` is not a *color*{t}, or `$name` is *not a defined palette*.
:::

## Override Variant

*Sets a variant color* of a *defined palette*{u} for a **specific scheme**.

::: signature

```scss
@mixin override-variant($scheme, $name, $variant, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$name`{v} | *string*{t} | The name of a defined palette |
| `$variant`{v} | *string*{t} | The name of the variant |
| `$color`{v} | *color*{t} | The color of the variant for the scheme |

```scss
@include termeh.override-variant("dark", "base", "surface", #33373e);
```

:::

::: error
Throw error if `$scheme`, `$name` or `$variant` is not a *string*{t}, `$color` is not a *color*{t}, or `$name` is *not a defined palette*.
:::

## Define Component Variant

*Sets a variant color* of a *defined palette*{u} that is used by **specific component**.

::: signature

```scss
@mixin define-component-variant($component, $name, $variant, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$component`{v} | *string*{t} | The name of the component |
| `$name`{v} | *string*{t} | The name of a defined palette |
| `$variant`{v} | *string*{t} | The name of the variant |
| `$color`{v} | *color*{t} | The color of the variant for the component |

```scss
@include termeh.define-component-variant(
  "button", "primary", "hover", #1565c0
);
```

:::

::: error
Throw error if `$component`, `$name` or `$variant` is not a *string*{t}, `$color` is not a *color*{t}, or `$name` is *not a defined palette*.
:::

## Override Component Variant

*Sets a variant color* of a *defined palette*{u} for **specific component** in **specific scheme**.

::: signature

```scss
@mixin override-component-variant(
  $scheme, $component, $name, $variant, $color
) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$component`{v} | *string*{t} | The name of the component |
| `$name`{v} | *string*{t} | The name of a defined palette |
| `$variant`{v} | *string*{t} | The name of the variant |
| `$color`{v} | *color*{t} | The color of the variant for the component in the scheme |

```scss
@include termeh.override-component-variant(
  "dark", "button", "primary", "hover", #90caf9
);
```

:::

::: error
Throw error if `$scheme`, `$component`, `$name` or `$variant` is not a *string*{t}, `$color` is not a *color*{t}, or `$name` is *not a defined palette*.
:::

## Color

Returns the **CSS variable**{k} of a palette color. It also registers the *palette color*{u} and all *scheme overrides*{u} in the **scheme system**. Use this **getter**{k} in component styles, so the color follows the active scheme.

::: signature

```scss
@function color($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined palette |

```scss
.button {
  background-color: termeh.color("primary");
  border-color: termeh.color("primary");
}
```

:::

::: error
Throw error if `$name` is not a *string*{t} or is *not a defined palette*.
:::

## Variant

Returns the **CSS variable**{k} of a palette variant. It also registers the *variant*{u} and all *scheme overrides*{u} in the **scheme system**.

A variant that is not defined is *created by the resolvers*{u}, or taken from the *fallback*{u} when they cannot create it.

The function returns `null`{d} when the variant cannot be resolved and there is no fallback.

::: signature

```scss
@function variant($name, $variant, $fallback: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a palette |
| `$variant`{v} | *string*{t} | The name of the variant |
| `$fallback`{v} | *var\<color\>*{t}, *color*{t} | The fallback value when the variant cannot be resolved |

```scss
.button {
  background-color: termeh.color("primary");

  &:hover {
    background-color: termeh.variant("primary", "hover");
  }
}
```

:::

::: error
Throw error if `$name` or `$variant` is not a *string*{t}.
:::

## Variant For

Returns the **CSS variable**{k} of a palette variant for **specific component**. It uses the variants and resolvers of that component, and registers the *variant*{u} and all *scheme overrides*{u} in the **scheme system**.

A variant that is not defined is *created by the resolvers*{u}, or taken from the *fallback*{u} when they cannot create it.

The function returns `null`{d} when the variant cannot be resolved and there is no fallback.

::: signature

```scss
@function variant-for($component, $name, $variant, $fallback: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$component`{v} | *string*{t} | The name of the component |
| `$name`{v} | *string*{t} | The name of a palette |
| `$variant`{v} | *string*{t} | The name of the variant |
| `$fallback`{v} | *var\<color\>*{t}, *color*{t} | The fallback value when the variant cannot be resolved |

```scss
.button:hover {
  $fallback: termeh.variant("primary", "hover");

  background-color: termeh.variant-for(
    "button", "primary", "hover",
    $fallback
  );
}
```

:::

::: error
Throw error if `$component`, `$name` or `$variant` is not a *string*{t}.
:::

## Colors

Returns a map of **palette names** and their **CSS variables**{k}, *optionally filtered by name*.

It registers each returned *color*{u} and its *scheme overrides*{u} in the **scheme system**, which makes it a good fit for generating **color modifiers**{k} such as `is-primary`{d} or `is-error`{d}.

::: signature

```scss
@function colors($includes: null, $excludes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$includes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | The palette names to include |
| `$excludes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | The palette names to exclude |

```scss
@each $name, $color in termeh.colors($excludes: ("error",)) {
  .button.is-#{$name} {
    background-color: $color;
  }
}

@each $name, $color in termeh.colors($includes: "all") {
  .alert.is-#{$name} {
    border-color: $color;
  }
}
```

:::

::: warn
The `base` palette is *never included*{u} in modifiers.
:::

::: error
Throw error if `$includes` or `$excludes` is not *null*{t}, *all*{t}, or a *list*{t}.
:::

:::::: appendix

## Appendix

For **special use cases**, the following functions return the *raw values*{u} **without**{i} registering anything in the **scheme system**. *Use them when Sass needs the actual color for calculations*.

### Color Value

Returns the *raw color* of a defined palette.

```scss
@function color-value($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined palette |

::: error
Throw error if `$name` is not a *string*{t} or is *not a defined palette*.
:::

### Scheme Color

Returns a palette's *overridden color* for a **specific scheme**, or `null`{d} if the scheme does not override it.

```scss
@function scheme-color($scheme, $name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$name`{v} | *string*{t} | The name of a defined palette |

::: error
Throw error if `$scheme` or `$name` is not a *string*{t}, or `$name` is *not a defined palette*.
:::

### Variant Value

Returns the *raw color* of a variant, or `null`{d} if the variant is not defined or cannot be resolved.

```scss
@function variant-value($name, $variant) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a palette |
| `$variant`{v} | *string*{t} | The name of the variant |

::: error
Throw error if `$name` or `$variant` is not a *string*{t}.
:::

### Variant Value For

Returns the *raw color* of a variant for **specific component**, or `null`{d} if variant is not defined or cannot be resolved.

```scss
@function variant-value-for($component, $name, $variant) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$component`{v} | *string*{t} | The name of the component |
| `$name`{v} | *string*{t} | The name of a palette |
| `$variant`{v} | *string*{t} | The name of the variant |

::: error
Throw error if `$component`, `$name` or `$variant` is not a *string*{t}.
:::

### Scheme Variant

Returns a palette's *overridden variant color* for a **specific scheme**, or `null`{d} if the scheme does not override it or cannot be resolved.

```scss
@function scheme-variant($scheme, $name, $variant) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$name`{v} | *string*{t} | The name of a palette |
| `$variant`{v} | *string*{t} | The name of the variant |

::: error
Throw error if `$scheme`, `$name` or `$variant` is not a *string*{t}.
:::

### Scheme Variant For

Returns the *overridden variant color* for a palette in a **specific scheme** and **component**, or `null`{d} if the scheme does not override it or cannot be resolved.

```scss
@function scheme-variant-for($scheme, $component, $name, $variant) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$component`{v} | *string*{t} | The name of the component |
| `$name`{v} | *string*{t} | The name of a palette |
| `$variant`{v} | *string*{t} | The name of the variant |

::: error
Throw error if `$scheme`, `$component`, `$name` or `$variant` is not a *string*{t}.
:::

::::::
