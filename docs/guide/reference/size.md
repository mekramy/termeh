---
outline: deep
description: API reference for Termeh sizes, including defining named size values, overriding them per scheme, and reading them as CSS variables.
---

# Element Sizes

Termeh provides named **size values**{k} for consistent sizing in components, such as *text*, *headings*, and inline elements like *buttons*, *avatars*, and *icons*.

A size is registered *once*{u} and read back as a **CSS variable**{k}, so one value can change per theme without touching your styles.

::: tip
Register sizes in the `em` unit. Because `em` is relative to the parent font size, a size scales with each element, so size stays **balanced** next to both *small* and *large* sizes.
:::

::: info
See [Default Sizes](/guide/config/sizes) to learn about the sizes Termeh registers by default.
:::

## Define Size

*Sets* or *replaces* a named size.

::: signature

```scss
@mixin define-size($name, $size) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The unique name for the size |
| `$size`{v} | *length*{t} | The size value |

```scss
@include termeh.define-size("small", 0.875rem);
@include termeh.define-size("medium", 1.25rem);
@include termeh.define-size("large", 1.5rem);
```

:::

::: error
Throw error if `$name` is not a *string*{t} or `$size` is not a *number*{t}.
:::

## Override Size

*Sets* or *replaces* the value of a *defined size*{u} for a **specific scheme**.

::: signature

```scss
@mixin override-size($scheme, $name, $size) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$name`{v} | *string*{t} | The name of the defined size to override |
| `$size`{v} | *length*{t} | The size value for the scheme |

```scss
@include termeh.override-size("compact", "medium", 0.9rem);
@include termeh.override-size("compact", "large", 1.25rem);
```

:::

::: error
Throw error if `$scheme` or `$name` is not a *string*{t}, `$size` is not a *number*, or `$name` *is not a defined size*.
:::

## Size

Returns the **CSS variable**{k} of a defined size.

It also registers the *default value*{u} and all *scheme overrides*{u} in the **scheme system**. Use this **getter**{k} in component styles, so the size follows the active scheme.

::: signature

```scss
@function size($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined size |

```scss
.button {
  font-size: termeh.size("medium");
}

.icon {
  width: termeh.size("large");
  height: termeh.size("large");
}
```

:::

::: error
Throw error if `$name` is not a *string*{t} or *is not a defined size*.
:::

## Sizes

Returns a map of **size names**{k} and their **CSS variables**{k}, *optionally filtered by name*.

It registers each returned *size*{u} and its *scheme overrides*{u} in the **scheme system**, which makes it a good fit for generating **size modifiers** such as `is-small`{d} or `is-large`{d}.

::: signature

```scss
@function sizes($includes: null, $excludes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$includes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Size names to include |
| `$excludes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Size names to exclude |

```scss
.button {
  @each $name, $size in termeh.sizes($includes: "all") {
    &.is-#{$name} {
      font-size: $size;
    }
  }
}

.avatar {
  @each $name, $size in termeh.sizes($excludes: ("small",)) {
    &.is-#{$name} {
      width: $size;
      height: $size;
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

For **special use cases**, the following functions return the *raw values*{u} **without**{i} registering anything in the **scheme system**. *Use them when Sass needs the actual size value for calculations*.

### Size Value

Returns the *raw value* of a defined size.

```scss
@function size-value($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined size |

::: error
Throw error if `$name` is not a *string*{t} or *is not a defined size*.
:::

### Scheme Size

Returns a size's *overridden value* for a **specific scheme**, or `null`{d} if the scheme does not override it.

```scss
@function scheme-size($scheme, $name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$name`{v} | *string*{t} | The name of a defined size |

::: error
Throw error if `$scheme` or `$name` is not a *string*{t}, or `$name` *is not a defined size*.
:::

::::::
