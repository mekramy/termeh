---
outline: deep
description: API reference for Termeh resolvers, including how variants are created from palette colors, how general and component resolvers work, and how to register your own.
---

# Resolvers

Termeh does not store every color your UI needs. Instead of asking you to define a *hover*, *light*, or *muted* shade for every palette, it creates them on demand with __resolvers__{i}.

A resolver is a small Sass function that receives a *palette color*{u} and returns the color of a requested variant, so one rule can produce the same variant for __every palette__ and __every scheme__.

This is what keeps a theme short. You define a few palettes, and Termeh creates the rest. When you need a different look, you do not edit Termeh. You *register your own resolver*, and it takes part in the same process.

::: info
See [Default Resolvers](/guide/config/colors#default-resolvers) for the resolvers that Termeh registers by default.
:::

::: warn
Resolvers create a variant for a scheme only when that scheme overrides the `base` palette. Otherwise Termeh cannot tell whether the scheme is *light* or *dark*, and the fallback is used.
:::

## How Resolvers Work

When you read a variant (*for example `termeh.variant("primary", "hover")`{scss}*), Termeh finds its color in this order:

1. The __explicitly defined__ color, if you defined one with `define-variant` or one of its scheme and component versions. It is returned directly and no resolver runs.
2. A color created by a __resolver__.
3. The __fallback__ value passed by the component to *getter functions*.

Resolvers are only asked about variants that *have no defined color*. This means a fixed color always wins over a rule, and a resolver is the right tool when you want a __rule__ instead of a list of colors.

### Resolver Function

A resolver is a function with exactly *six parameters*{u}. It returns a `color`{d}, or `null`{d} when it does not know the variant, so the next resolver can try.

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t}, *null*{t} | The name of the scheme, or `null`{d} for the default scheme |
| `$palette`{v} | *string*{t} | The name of the palette |
| `$is-light`{v} | *boolean*{t} | Whether the base color is light |
| `$base`{v} | *color*{t} | The base color of the scheme |
| `$color`{v} | *color*{t} | The palette color to create the variant from |
| `$variant`{v} | *string*{t} | The name of the variant |

```scss
@use "sass:meta";
@use "termeh";

@function brand-resolver(
  $scheme, $palette, $is-light, $base, $color, $variant
) {
  @if $variant == "soft" {
    @return termeh.mix($color, $base, 12%);
  }

  @return null;
}

@include termeh.fallback-resolver(meta.get-function("brand-resolver"));
```

::: warn
__Always__ end a resolver with `@return null;`{scss}. A resolver should only answer for the variants it knows and leave everything else to the others.
:::

::: tip
The `$is-light` and `$base` arguments let one resolver work in both *light* and *dark* themes. Because `$base` is the base color of the *requested scheme*, the same resolver can return a different color for each scheme without any extra code.
:::

### General and Component Resolvers

A resolver is registered either for the __general__{k} scope or for a __specific component__{k}.

- A __general resolver__{i} is registered without a component name. It is used by the getters that do not take a component: `variant`, `variant-value`, and `scheme-variant`.
- A __component resolver__{i} is registered with a component name, such as `button`{d} or `table`{d}. It is used only by the `*-for`{a} getters of that component: `variant-for`, `variant-value-for`, and `scheme-variant-for`.

The two scopes are __separate__. A component never falls back to the general resolvers, and the general getters never see component resolvers. This is why a component resolver can safely use short, local variant names such as `column-separator`{d} without clashing with other components.

### Resolution Order

Resolvers of a scope are tried one by one until one of them returns a color. The __first color returned wins__, and the rest are not called.

Resolvers are tried in two groups:

1. Resolvers added with `define-resolver`, starting from the __latest__{k} one.
2. Resolvers added with `fallback-resolver`, in the order they were added.

Call `fallback-resolver` *once* to register a *default resolver*{u}, such as one supplied by Termeh or a custom component. The registered resolver can then run whenever a variant needs resolving. Use `define-resolver` for your own resolvers: they run first, so you can *override those defaults*.

## Define Resolver

*Registers* a resolver that is called *before all existing resolvers*{u} of its scope, so it can replace a color that a built-in resolver creates. When you define several, the *latest one gets the first chance*{u}.

::: signature

```scss
@mixin define-resolver($resolver, $component: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$resolver`{v} | *function*{t} | The function that resolves a variant |
| `$component`{v} | *string*{t}, *null*{t} | The component name, or `null`{d} for the general scope |

```scss
@use "sass:meta";
@use "termeh";

@function table-resolver(
  $scheme, $palette, $is-light, $base, $color, $variant
) {
  @if $variant == "column-separator" {
    @return termeh.alpha(termeh.variant("base", "separator"), 0.5);
  }

  @return null;
}

@include termeh.define-resolver(
  meta.get-function("table-resolver"),
  "table"
);
```

:::

::: warn
If your function arguments do not match the expected signature, __sass compiler__ will throw an error on compilation.
:::

::: error
Throw error if `$resolver` is not a *function*{t}, or `$component` is neither a *string*{t} nor *null*{t}.
:::

## Fallback Resolver

Call this mixin once to register a *default resolver* for its scope. The resolver can then run whenever a variant needs resolving, after resolvers added with `define-resolver`.

::: signature

```scss
@mixin fallback-resolver($resolver, $component: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$resolver`{v} | *function*{t} | The function that resolves a variant |
| `$component`{v} | *string*{t}, *null*{t} | The component name, or `null`{d} for the general scope |

```scss
@use "sass:meta";
@use "termeh";

@function pill-resolver(
  $scheme, $palette, $is-light, $base, $color, $variant
) {
  @if $variant == "background" {
    @return transparent;
  }

  @return null;
}

@include termeh.fallback-resolver(
  meta.get-function("pill-resolver"),
  "pill"
);
```

:::

::: warn
If your function arguments do not match the expected signature, __sass compiler__ will throw an error on compilation.
:::

::: error
Throw error if `$resolver` is not a *function*{t}, or `$component` is neither a *string*{t} nor *null*{t}.
:::
