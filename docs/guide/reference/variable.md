---
outline: deep
description: API reference for Termeh variables, including defining, overriding per scheme, and reading component values as CSS variables.
---

# Variables

Termeh provides a shared set of **variables**{k} for every component. A variable is registered *once*{u} and read back as a **CSS variable**{k}, so one value can change per theme without touching your styles.

::: info
See [Default Variables](/guide/config/variables) to learn about the variables Termeh registers by default.
:::

## Define

*Sets* or *replaces* the value of a variable for a component property.

::: signature

```scss
@mixin define($component, $property, $value) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$component`{v} | *string*{t} | The component name |
| `$property`{v} | *string*{t} | The property name |
| `$value`{v} | *any*{t} | The property value |

```scss
@include termeh.define("document", "direction", rtl);
@include termeh.define("padding", "control", 1.2em);
```

:::

::: error
Throw error if `$component` or `$property` is not a *string*{t}.
:::

## Override

*Sets* or *replaces* the value of a component property for a **specific scheme**.

::: signature

```scss
@mixin override($scheme, $component, $property, $value) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$component`{v} | *string*{t} | The component name |
| `$property`{v} | *string*{t} | The property name |
| `$value`{v} | *any*{t} | The scheme-specific property value |

```scss
@include termeh.override("compact", "padding", "control", 1.3em);
```

:::

::: error
Throw error if `$scheme`, `$component` or `$property` is not a *string*{t}.
:::

## Var

Returns the **CSS variable**{k} of a component property, or a *fallback*{u} when *no value is registered* or the *value is falsy*. It also registers the *default value*{u} and *all scheme overrides*{u} in the **scheme system**. Use this **getter**{k} in component styles so that the value follows the active scheme.

::: signature

```scss
@function var($component, $property, $fallback: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$component`{v} | *string*{t} | The component name |
| `$property`{v} | *string*{t} | The property name |
| `$fallback`{v} | *any*{t} | The fallback value when the property has no value |

```scss
.button {
  padding: termeh.var("button", "padding", 1rem);
  border-radius: termeh.var("button", "radius", 0.5rem);
}
```

:::

::: error
Throw error if `$component` or `$property` is not a *string*{t}.
:::

:::::: appendix

## Appendix

For **special use cases**, the following functions return the *raw values*{u} **without**{i} registering anything in the **scheme system**.

### Value

Returns the *raw value* of a component property, or `null`{d} when *no value is registered*.

```scss
@function value($component, $property) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$component`{v} | *string*{t} | The component name |
| `$property`{v} | *string*{t} | The property name |

```scss
$grid-units: termeh.value("grid", "units");
$box-sizes: termeh.value("box", "sizes");
```

::: error
Throw error if `$component` or `$property` is not a *string*{t}.
:::

### Scheme Value

Returns a component property's *override value* for a *specific scheme*{u}, or `null`{d} if the *scheme has no override*.

```scss
@function scheme-value($scheme, $component, $property) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t} | The name of the scheme |
| `$component`{v} | *string*{t} | The component name |
| `$property`{v} | *string*{t} | The property name |

::: error
Throw error if `$scheme`, `$component` or `$property` is not a *string*{t}.
:::

::::::
