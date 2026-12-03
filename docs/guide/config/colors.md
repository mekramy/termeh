---
outline: deep
description: Default color palettes and variants that Termeh registers, how colors are resolved, and how to change or extend them.
---

# Default Colors

**Palettes**{k} are the *only source of color*{u} in Termeh. Every color the UI generates, such as *text*, *backgrounds*, *borders*, *hover states*, and modifiers like `is-primary`{d}, is created from a palette.

Because components never hard-code colors, changing the **scheme**{i} restyles every component that uses it.

Termeh already defines a default set of *palettes*{u} and a default set of *variants*{u} (such as *hover*, *muted*, or *surface*) for them, so the framework looks consistent out of the box. You can *change* a palette color, *add* new palettes, *fix* a variant to a color you choose, or write your own **resolvers**{i} to change how variants are created.

::: tip
Define your colors and resolvers **before** you include any component module, so that components pick up your custom values.
:::

::: warn Warning
Avoid the default sass color functions. Use `termeh.mix` to blend two colors and `termeh.alpha` to change a color's opacity.
:::

::: info
See [Palette Reference](/guide/reference/palette) for advanced usage and complete reference.
:::

## How Colors Work

A palette is a named base color, such as *primary*{u} or *error*{u}. The special `base`{d} palette is the main color of the theme: it is usually the *document background*, and it decides whether the theme is *light* or *dark*. All other palettes are **accent colors**.

All default variants are derived from the `base`{d} palette. Other palettes are mainly used for *color modifiers*{u}, such as `is-primary`{d}.

A **variant**{k} is a color derived from a palette for a specific purpose, such as *hover*, *light*, or *foreground*. When a component asks for a variant, Termeh finds it in this order:

1. An **explicitly defined** variant color. If you defined one, it is used and no resolver runs.
2. A color created by a **resolver**{i}.
3. The **fallback** value passed by the component to *getter functions*.

::: tip
A **resolver** is a function that builds a variant from the *palette color*{u} and the *base color*{u}. If it can build the variant, it returns a `color`; otherwise it returns `null`, and the next resolver is tried. The *first returned color wins*.
:::

::: info
The `palette` function generates shades of a color across **weights** from *50*{u} to *900*{u}, where *500*{u} is the original color. The built-in resolvers choose different weights for light and dark themes, so variants keep good contrast in both.
:::

::: warn
Variants are resolved for a scheme only when that scheme overrides the **base palette**, because the base color decides whether the scheme is light or dark. When you add a scheme, override `base` for it as well.
:::

## Default Palettes

Termeh registers these palettes by default. Each palette is a base color that *variant colors are created from*{u}.

```scss
@include termeh.define-palette("base", white);
@include termeh.define-palette("shade", #667085);
@include termeh.define-palette("primary", #2196f3);
@include termeh.define-palette("error", #c00021);
```

- `base`{m} - Base theme color and document background.
- `shade`{m} - Neutral gray palette.
- `primary`{m} - Main accent color palette.
- `error`{m} - Error and danger color palette.

## Customize

Use `define-palette` to *change* the color of a default palette or *add* a new palette. A new palette gets all the general variants automatically.

```scss
@include termeh.define-palette("primary", #6750a4);
@include termeh.define-palette("success", #4caf50);
```

Use `override-palette` to change a color only for a **specific scheme**. *Remember to override `base` for the scheme, so its variants are resolved*.

```scss
@include termeh.override-palette("dark", "base", #0d1b2a);
@include termeh.override-palette("dark", "primary", #5db1f7);
```

Use `define-variant` to fix a variant to a *specific color* instead of letting resolvers create it. Use `override-variant` to do it for one *scheme* only.

```scss
@include termeh.define-variant("primary", "hover", #1976d2);
@include termeh.override-variant("dark", "base", "surface", #1b263b);
```

Use `define-component-variant` and `override-component-variant` to set a special variant for a specific component.

```scss
@include termeh.define-component-variant(
    "button", "primary", "hover", #1565c0
);
@include termeh.override-component-variant(
    "dark", "button", "primary", "hover", #90caf9
);
```

### Custom Resolvers

Use a resolver when you want to *create variants by rule*{u} instead of *fixing each one by hand*, or when you need a variant that Termeh does not provide. A resolver is a function that returns a `color`{d} or `null`{d}. The [default resolvers](#default-resolvers) below are complete examples.

Every resolver receives the same parameters:

- `$scheme`{m} *string*{t} - Name of the scheme being resolved, or `null`{d} for the default scheme.
- `$palette`{m} *string*{t} - Name of the palette the variant belongs to, such as `primary`{d}.
- `$is-light`{m} *bool*{t} - `true`{d} when the base color is *light*.
- `$base`{m} *color*{t} - Base color of the scheme.
- `$color`{m} *color*{t} - Color of the palette itself.
- `$variant`{m} *string*{t} - Name of the variant being requested, such as `hover`{d}.

Use `define-resolver` to *add* a resolver that is tried before all existing ones, so it can replace a color that a default resolver creates. The most recently defined resolver has priority.

```scss
@include termeh.define-resolver($resolver, $component: null);
```

Use `fallback-resolver` to *add* a resolver as a last resort. It is called only if the other resolvers cannot create the requested variant.

```scss
@include termeh.fallback-resolver($resolver, $component: null);
```

Pass the `$component` name to apply a resolver to that component only; without it, the resolver applies to the general variants of every palette.

::: warn
Resolvers run only for variants that have *no explicitly defined color*{u}. A variant defined with `define-variant` is always returned directly. See [Resolvers](/guide/reference/resolver) for more details.
:::

## Default Resolvers

Termeh provides *built-in resolvers*{u} for the general variants of palettes and for the *overlay*, *box*, *table*, *input*, and *component* components. Each section below shows the resolver code and lists the variants it creates.

All of them are registered with `fallback-resolver`, so a resolver you add with `define-resolver` is always tried first and can replace any of these colors.

### Base Resolver

This is a **general resolver**{k} for the `base`{d} palette. It *ignores all other palettes*.

```scss
@function base-resolver(
    $scheme, $palette, $is-light, $base, $color, $variant
) {
    @if $palette != "base" {
        @return null;
    }

    @if $variant == "foreground" {
        @return #0d1b2a;
    } @else if $variant == "background" {
        @return termeh.color("base");
    } @else if $variant == "separator" {
        @return #e0e4eb;
    } @else if $variant == "surface" {
        @return #f8f9fa;
    } @else if $variant == "surface-hover" {
        @return #eef0f3;
    } @else if $variant == "disabled-border" {
        @return termeh.variant("base", "separator");
    } @else if $variant == "disabled-foreground" {
        @return termeh.variant("shade", "muted");
    } @else if $variant == "disabled-background" {
        @return termeh.variant("base", "surface");
    }

    @return null;
}
```

- `foreground`{m} - Text color on the base background.
- `background`{m} - Theme background, usually the page background.
- `separator`{m} - Borders and dividers.
- `surface`{m} - Background of raised areas, such as *cards* and `<code>`{-}.
- `surface-hover`{m} - Hover state of the surface.
- `disabled-border`{m} - Border of disabled elements.
- `disabled-foreground`{m} - Text of disabled elements.
- `disabled-background`{m} - Background of disabled elements.

### Palette Resolver

This is a **general resolver**{k} for the `non-base`{d} palettes. Light and dark themes *use different color weights*.

```scss
@function palette-resolver(
    $scheme, $palette, $is-light, $base, $color, $variant
) {
    @if $palette == "base" {
        @return null;
    }

    $shade: termeh.color-value("shade");
    @if $scheme {
        $override: termeh.scheme-color($scheme, "shade");
        @if $override {
            $shade: $override;
        }
    }

    @if $variant == "text" {
        $weight: termeh.iif($is-light, "700", "200");
        $variation: termeh.palette($color, $weight);
        @return termeh.mix($variation, $base, 90%);
    } @else if $variant == "foreground" {
        $weight: termeh.iif($is-light, "900", "100");
        $variation: termeh.palette($color, $weight);
        @return termeh.mix($variation, $base, 5%);
    } @else if $variant == "decorator" {
        $weight: termeh.iif($is-light, "800", "200");
        $variation: termeh.palette($color, $weight);
        @return termeh.mix($variation, $base, 60%);
    } @else if $variant == "hover" {
        $weight: termeh.iif($is-light, "700", "300");
        @return termeh.palette($color, $weight);
    } @else if $variant == "light" {
        $weight: termeh.iif($is-light, "800", "200");
        $variation: termeh.palette($color, $weight);
        @return termeh.mix($variation, $base, 10%);
    } @else if $variant == "light-hover" {
        $weight: termeh.iif($is-light, "800", "200");
        $variation: termeh.palette($color, $weight);
        @return termeh.mix($variation, $base, 15%);
    } @else if $variant == "muted" {
        $weight: termeh.iif($is-light, "900", "100");
        $variation: termeh.palette($color, $weight);
        $grayscale: termeh.mix($variation, $shade, 65%);
        @return termeh.mix($grayscale, $base, 65%);
    } @else if $variant == "muted-hover" {
        $weight: termeh.iif($is-light, "900", "100");
        $variation: termeh.palette($color, $weight);
        $grayscale: termeh.mix($variation, $shade, 65%);
        @return termeh.mix($grayscale, $base, 85%);
    }

    @return null;
}
```

- `text`{m} - Text color of the palette on a plain background.
- `foreground`{m} - Text color on the palette color.
- `decorator`{m} - Decorative accent, such as borders and small details.
- `hover`{m} - Hover state of the palette color.
- `light`{m} - Soft tinted background of the palette color.
- `light-hover`{m} - Hover state of the light variant.
- `muted`{m} - Subdued, less saturated version of the palette color.
- `muted-hover`{m} - Hover state of the muted variant.

### Overlay Resolver

This resolver is registered for the `overlay`{d} component.

```scss
@function overlay-resolver(
    $scheme, $palette, $is-light, $base, $color, $variant
) {
    @if $palette != "base" {
        @if $variant == "accent" {
            @return termeh.variant($palette, "text");
        }
    }

    @if $variant == "accent" {
        @return termeh.variant("base", "foreground");
    } @else if $variant == "foreground" {
        @return termeh.variant("base", "foreground");
    } @else if $variant == "background" {
        @return termeh.color("base");
    }

    @return null;
}
```

- `accent`{m} - Accent of the overlay. Uses the palette text variant, or the base foreground for the *base palette*.
- `foreground`{m} - Text color on the overlay.
- `background`{m} - Background of the overlay.

### Box Resolver

This resolver is registered for the `box`{d} component.

```scss
@function box-resolver(
    $scheme, $palette, $is-light, $base, $color, $variant
) {
    @if $variant == "background" {
        @return termeh.color("base");
    } @else if $variant == "surface" {
        @return termeh.variant("base", "surface");
    } @else if $variant == "separator" {
        @return termeh.variant("base", "separator");
    } @else if $variant == "overlay-accent" {
        @return termeh.variant-for("overlay", $palette, "accent");
    } @else if $variant == "overlay-foreground" {
        @return termeh.variant-for("overlay", $palette, "foreground");
    } @else if $variant == "overlay-background" {
        @return termeh.variant-for("overlay", $palette, "background");
    }

    @return null;
}
```

- `background`{m} - Background of the box.
- `surface`{m} - Background of raised areas inside the box.
- `separator`{m} - Borders and dividers of the box.
- `overlay-accent`{m} - Accent of the overlay inside the box.
- `overlay-foreground`{m} - Text color of the overlay inside the box.
- `overlay-background`{m} - Background of the overlay inside the box.

### Table Resolver

This resolver is registered for the `table`{d} component.

```scss
@function table-resolver(
    $scheme, $palette, $is-light, $base, $color, $variant
) {
    @if $palette != "base" {
        @if $variant == "decorator" {
            @return $color;
        } @else if $variant == "sorted-text" {
            @return termeh.variant($palette, "text");
        } @else if $variant == "sorted-background" {
            @return termeh.alpha($color, 0.05);
        }
    }

    @if $variant == "decorator" {
        @return termeh.color("primary");
    } @else if $variant == "sorted-text" {
        @return termeh.variant("primary", "text");
    } @else if $variant == "sorted-background" {
        @return termeh.alpha(termeh.color("primary"), 0.05);
    } @else if $variant == "striped-background" {
        @return termeh.variant("base", "surface");
    } @else if $variant == "hover-background" {
        @return termeh.variant("base", "surface-hover");
    } @else if $variant == "row-separator" {
        @return termeh.variant("base", "separator");
    } @else if $variant == "column-separator" {
        @return transparent;
    } @else if $variant == "section-separator" {
        @return termeh.alpha(termeh.color("shade"), 0.35);
    }

    @return null;
}
```

- `decorator`{m} - Decorative lines of the table.
- `sorted-text`{m} - Text color of the sorted column.
- `sorted-background`{m} - Background of the sorted column.
- `striped-background`{m} - Background of striped rows.
- `hover-background`{m} - Background of the hovered row.
- `row-separator`{m} - Separator between rows.
- `column-separator`{m} - Separator between columns.
- `section-separator`{m} - Separator between table sections.

### Input Resolver

This resolver is registered for the `input`{d} component.

```scss
@function input-resolver(
    $scheme, $palette, $is-light, $base, $color, $variant
) {
    @if $palette != "base" {
        @if $variant == "accent" {
            @return $color;
        } @else if $variant == "accent-text" {
            @return termeh.variant($palette, "text");
        } @else if $variant == "accent-foreground" {
            @return termeh.variant($palette, "foreground");
        }
    }

    @if $variant == "meta" {
        @return termeh.variant("shade", "text");
    } @else if $variant == "placeholder" {
        @return termeh.variant("shade", "light");
    } @else if $variant == "border" {
        @return termeh.variant("base", "separator");
    } @else if $variant == "background" {
        @return termeh.iif($is-light, white, $base);
    } @else if $variant == "hover-background" {
        @return termeh.variant("base", "surface");
    }

    @if $variant == "accent" {
        @return termeh.color("primary");
    } @else if $variant == "accent-text" {
        @return termeh.variant("primary", "text");
    } @else if $variant == "accent-foreground" {
        @return termeh.variant("primary", "foreground");
    }

    @if $variant == "disabled-border" {
        @return termeh.variant("base", "disabled-border");
    } @else if $variant == "disabled-foreground" {
        @return termeh.variant("base", "disabled-foreground");
    } @else if $variant == "disabled-background" {
        @return transparent;
    }

    @return null;
}
```

- `accent`{m} - Accent of the focused input.
- `accent-text`{m} - Text color on the accent.
- `accent-foreground`{m} - Text color on top of the accent.
- `meta`{m} - Color of helper texts, such as hints and legends.
- `placeholder`{m} - Color of placeholder text.
- `border`{m} - Border of the input.
- `background`{m} - Background of the input. White in light themes, base color in dark themes.
- `hover-background`{m} - Background of the hovered input.
- `disabled-border`{m} - Border of the disabled input.
- `disabled-foreground`{m} - Text color of the disabled input.
- `disabled-background`{m} - Background of the disabled input.

### Component Resolver

This resolver is registered for the `component`{d} component.

```scss
@function component-resolver(
    $scheme, $palette, $is-light, $base, $color, $variant
) {
    @if $palette != "base" {
        // Defaults
        @if $variant == "muted" {
            @return termeh.variant($palette, "muted");
        }

        // Simple
        @if $variant == "simple-accent" {
            @return $color;
        } @else if $variant == "simple-text" {
            @return termeh.variant($palette, "text");
        } @else if $variant == "simple-hover" {
            @return termeh.variant($palette, "light");
        }

        // Light
        @if $variant == "light-accent" {
            @return $color;
        } @else if $variant == "light-foreground" {
            @return termeh.variant($palette, "text");
        } @else if $variant == "light-background" {
            @return termeh.variant($palette, "light");
        } @else if $variant == "light-hover" {
            @return termeh.variant($palette, "light-hover");
        }

        // Accent
        @if $variant == "accent" {
            @return $color;
        } @else if $variant == "accent-text" {
            @return termeh.variant($palette, "text");
        } @else if $variant == "accent-foreground" {
            @return termeh.variant($palette, "foreground");
        } @else if $variant == "accent-background" {
            @return $color;
        } @else if $variant == "accent-hover" {
            @return termeh.variant($palette, "hover");
        }
    }

    // Defaults
    @if $variant == "text" {
        @return termeh.variant("shade", "text");
    } @else if $variant == "separator" {
        @return termeh.variant("base", "separator");
    } @else if $variant == "muted" {
        @return termeh.variant("shade", "muted");
    }

    // Simple
    @if $variant == "simple-accent" {
        @return termeh.color("shade");
    } @else if $variant == "simple-text" {
        @return termeh.variant("shade", "text");
    } @else if $variant == "simple-hover" {
        @return termeh.variant("shade", "light");
    }

    // Light
    @if $variant == "light-accent" {
        @return termeh.color("shade");
    } @else if $variant == "light-foreground" {
        @return termeh.variant("shade", "text");
    } @else if $variant == "light-background" {
        @return termeh.variant("shade", "light");
    } @else if $variant == "light-hover" {
        @return termeh.variant("shade", "light-hover");
    }

    // Accent
    @if $variant == "accent" {
        @return termeh.color("primary");
    } @else if $variant == "accent-text" {
        @return termeh.variant("primary", "text");
    } @else if $variant == "accent-foreground" {
        @return termeh.variant("primary", "foreground");
    } @else if $variant == "accent-background" {
        @return termeh.color("primary");
    } @else if $variant == "accent-hover" {
        @return termeh.variant("primary", "hover");
    }

    // Disabled states
    @if $variant == "disabled-text" {
        @return termeh.variant("shade", "muted");
    } @else if $variant == "disabled-border" {
        @return termeh.variant("base", "disabled-border");
    } @else if $variant == "disabled-foreground" {
        @return termeh.variant("base", "disabled-foreground");
    } @else if $variant == "disabled-background" {
        @return termeh.variant("base", "disabled-background");
    }

    @return null;
}
```

- `text`{m} - Text color of the component.
- `separator`{m} - Borders and dividers of the component.
- `muted`{m} - Subdued color of the component.
- `simple-accent`{m} - Accent of the simple style.
- `simple-text`{m} - Text color of the simple style.
- `simple-hover`{m} - Hover background of the simple style.
- `light-accent`{m} - Accent of the light style.
- `light-foreground`{m} - Text color of the light style.
- `light-background`{m} - Background of the light style.
- `light-hover`{m} - Hover background of the light style.
- `accent`{m} - Accent of the solid style.
- `accent-text`{m} - Text color on the accent.
- `accent-foreground`{m} - Text color on top of the accent background.
- `accent-background`{m} - Background of the solid style.
- `accent-hover`{m} - Hover background of the solid style.
- `disabled-text`{m} - Text color of the disabled component.
- `disabled-border`{m} - Border of the disabled component.
- `disabled-foreground`{m} - Text color of the disabled component.
- `disabled-background`{m} - Background of the disabled component.
