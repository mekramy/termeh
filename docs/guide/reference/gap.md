---
outline: deep
description: API reference for Termeh gaps, including defining named spacing values, overriding them per scheme, and reading them as CSS variables.
---

# Spacing

Termeh provides named __gap values__{k} for consistent spacing in components, such as *padding* and *space between elements*.

A gap is registered *once*{u} and read back as a __CSS variable__{k}, so one value can change per theme without touching your styles.

::: tip
Register gaps in the `em` unit. Because `em` is relative to the current font size, a gap scales with each element, so spacing stays __balanced__ next to both *small* and *large* sizes.
:::

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Define Gap

*Sets* or *replaces* a named gap.

::: signature

```scss
@mixin define-gap($name, $gap) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The unique name for the gap |
| `$gap`{v} | *length*{t} | The gap value |

```scss
@include termeh.define-gap("small", 0.8em);
@include termeh.define-gap("medium", 1.25em);
@include termeh.define-gap("large", 1.5em);
```

:::

::: error
Throw error if `$name` is not a *string*{t} or `$gap` is not a *number*{t}.
:::

## Override Gap

*Sets* or *replaces* the value of a *defined gap*{u} for a __specific scheme__.

::: signature

```scss
@mixin override-gap($scheme, $name, $gap) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$name`{v} | *string*{t} | The name of the defined gap to override |
| `$gap`{v} | *length*{t} | The gap value for the scheme |

```scss
@include termeh.override-gap("compact", "medium", 1.1em);
@include termeh.override-gap("compact", "large", 1.3em);
```

:::

::: error
Throw error if `$scheme` or `$name` is not a *string*{t}, `$gap` is not a *number*{t}, or `$name` *is not a defined gap*.
:::

## Gap

Returns the __CSS variable__{k} of a defined gap.

It also registers *default value*{u} and all *scheme overrides*{u} in the __scheme system__. Use this __getter__{k} in component styles, so the gap follows the active scheme.

::: signature

```scss
@function gap($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined gap |

```scss
.card {
  padding: termeh.gap("normal");
  gap: termeh.gap("small");
}
```

:::

::: error
Throw error if `$name` is not a *string*{t} or *is not a defined gap*.
:::

## Gaps

Returns a map of __gap names__ and their __CSS variables__{k}, *optionally filtered by name*.

It registers each returned *gap*{u} and its *scheme overrides*{u} in the __scheme system__, which makes it a good fit for generating __gap modifiers__ such as `is-small-gap`{d} or `is-large-gap`{d} .

::: signature

```scss
@function gaps($includes: null, $excludes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$includes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Gap names to include |
| `$excludes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Gap names to exclude |

```scss
.grid {
  @each $name, $gap in termeh.gaps($includes: "all") {
    .is-#{$name}-gap {
      gap: $gap;
    }
  }
}
```

:::

::: error
Throw error if `$includes` or `$excludes` is not *null*{t}, *all*{t}, or a *list*{t}.
:::

:::::: appendix

## Appendix

For __special use cases__, the following functions return the *raw values*{u} __without__{i} registering anything in the __scheme system__. *Use them when Sass needs the actual gap value for calculations*.

### Gap Value

Returns the *raw value* of a defined gap.

```scss
@function gap-value($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined gap |

::: error
Throw error if `$name` is not a *string*{t} or *is not a defined gap*.
:::

### Scheme Gap

Returns a gap's *overridden value* for a __specific scheme__, or `null`{d} if the scheme does not override it.

```scss
@function scheme-gap($scheme, $name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$name`{v} | *string*{t} | The name of a defined gap |

::: error
Throw error if `$scheme` or `$name` is not a *string*{t}, or `$name` *is not a defined gap*.
:::

::::::
