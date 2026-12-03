---
outline: deep
description: API reference for Termeh utility functions for colors, contrast, calculations, shadows, and validation.
---

# Utility Functions

Termeh provides reusable **utility functions**{k} for *color palettes* and *contrast*, *CSS calculations*, *shadows*, and *Sass value validation*. Use them to keep component styles readable and consistent without repeating calculations.

## Palette

Generates a named **palette shade**{k} from a base color. Variant `500`{d} returns the original color.

Variants `50`{d} through `400`{d} mix the base color with a *bright tone*.

Variants `600`{d} through `900`{d} mix it with a *dark tone*.

```scss
@function palette($color, $variant) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *color*{t} | The base color |
| `$variant`{v} | *string*{t} | The shade name |

::: alert
Available variants are `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, and `900`.
:::

::: error
Throw error if `$color` is not a *color*{t}, `$variant` is not a *string*{t}, or `$variant` is *unknown*.
:::

## Luminance

Calculates the **relative luminance**{k} of a color using the **WCAG formula**{i}. The result ranges from `0`{d} for the darkest possible color to `1`{d} for the lightest possible color.

```scss
@function luminance($color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *color*{t} | The color to measure |

::: error
Throw error if `$color` is not a *color*{t}.
:::

## Darkest

Returns the **darker**{k} of two colors by comparing their *luminance*{u}.

```scss
@function darkest($color1, $color2) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color1`{v} | *color*{t} | The first color |
| `$color2`{v} | *color*{t} | The second color |

::: error
Throw error if `$color1` or `$color2` is not a *color*{t}.
:::

## Lightest

Returns the **lighter**{k} of two colors by comparing their *luminance*{u}.

```scss
@function lightest($color1, $color2) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color1`{v} | *color*{t} | The first color |
| `$color2`{v} | *color*{t} | The second color |

::: error
Throw error if `$color1` or `$color2` is not a *color*{t}.
:::

## Contrast Ratio

Calculates the **WCAG contrast ratio**{k} between a *background* and *foreground* color. Higher values mean the colors are *easier to distinguish*{u}. The result ranges from `1`{d} to `21`{d}.

::: tip
For normal text, **WCAG AA** recommends a contrast ratio of at least `4.5`.
:::

```scss
@function contrast-ratio($back, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$back`{v} | *color*{t} | The background color |
| `$color`{v} | *color*{t} | The foreground color |

::: error
Throw error if `$back` or `$color` is not a *color*{t}.
:::

## Tone

Checks whether a color is **light**{k} or **dark**{k}. This function returns `light`{d} or `dark`{d} string.

```scss
@function tone($color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *color*{t} | The color to check |

::: error
Throw error if `$color` is not a *color*{t}.
:::

## Contrast

Returns the option with the **higher contrast**{k} against the *base color*.

```scss
@function contrast($base, $color1, $color2) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$base`{v} | *color*{t} | The base color against which both options are compared |
| `$color1`{v} | *color*{t} | The first option |
| `$color2`{v} | *color*{t} | The second option |

::: error
Throw error if `$base`, `$color1`, or `$color2` is not a *color*{t}.
:::

## Harmony

Returns the option with the **lower contrast**{k} against the *base color*.

```scss
@function harmony($base, $color1, $color2) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$base`{v} | *color*{t} | The base color against which both options are compared |
| `$color1`{v} | *color*{t} | The first option |
| `$color2`{v} | *color*{t} | The second option |

::: error
Throw error if `$base`, `$color1`, or `$color2` is not a *color*{t}.
:::

## Alpha

Sets a color's **opacity**{k} using *CSS relative color syntax*. It also supports values returned by **palette getters**{k}.

```scss
@function alpha($value, $opacity) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *var\<color\>*{t}, *color*{t} | The base color |
| `$opacity`{v} | *var\<number\>*{t}, *number*{t} | The opacity, from `0`{d} to `1`{d} |

## Mix

**Mixes**{k} two colors using a *weight*. The returned color **keeps** the alpha channel of `$color`{v}.

```scss
@function mix($color, $base, $weight) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$color`{v} | *color*{t} | The main color |
| `$base`{v} | *color*{t} | The color to mix with |
| `$weight`{v} | *number*{t} | The mix weight, from `0`{d} to `1`{d} |

::: error
Throw error if `$color` or `$base` is not a *color*{d}, or `$weight` is not a *number*{d}.
:::

## Iif

Returns one of two values based on a **condition**{k}. This is a compact alternative to an `@if`{scss} block inside a declaration.

```scss
@function iif($condition, $truly, $falsy) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$condition`{v} | *boolean*{t} | The condition to check |
| `$truly`{v} | *any*{t} | The value returned when the condition is `true`{d} |
| `$falsy`{v} | *any*{t} | The value returned when the condition is `false`{d} |

## Important

Marks a value with `!important`{scss}, or returns `null`{d} if the value is *falsy*{u}.

```scss
@function important($value) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *any*{t} | The value to mark as important |

## Negate

**Reverses**{k} the *sign* of a value using CSS `calc()`.

```scss
@function negate($value) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *var\<length\>*{t}, *length*{t} | The value to negate |

## Half

**Divides**{k} a value *by two* using CSS `calc()`.

```scss
@function half($value) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *var\<length\>*{t}, *length*{t} | The value to halve |

## Double

**Multiplies**{k} a value *by two* using CSS `calc()`.

```scss
@function double($value) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *var\<length\>*{t}, *length*{t} | The value to double |

## Child Radius

Calculates a child's **border radius**{k} from the *parent's radius* and *padding*. The result keeps nested corners visually concentric.

```scss
@function child-radius($parent-radius, $padding) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$parent-radius`{v} | *var\<length\>*{t}, *length*{t} | The parent's border radius |
| `$padding`{v} | *var\<length\>*{t}, *length*{t} | The space between the parent and child |

## Shadow

Creates a **standard box shadow**{k}. The *blur is twice the depth*, and the shadow color has `0.1` opacity.

```scss
@function shadow($x, $y, $depth, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$x`{v} | *var\<length\>*{t}, *length*{t} | The horizontal offset |
| `$y`{v} | *var\<length\>*{t}, *length*{t} | The vertical offset |
| `$depth`{v} | *var\<length\>*{t}, *length*{t} | The shadow depth |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | The shadow color |

## Soft Shadow

Creates a **soft box shadow**{k}. The blur is *three times the depth* and the *spread is negative depth*. The shadow color has `0.1` opacity.

```scss
@function soft-shadow($x, $y, $depth, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$x`{v} | *var\<length\>*{t}, *length*{t} | The horizontal offset |
| `$y`{v} | *var\<length\>*{t}, *length*{t} | The vertical offset |
| `$depth`{v} | *var\<length\>*{t}, *length*{t} | The shadow depth |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | The shadow color |

## Flat Shadow

Creates a **flat box shadow**{k} with *no offset or blur*. The shadow grows the element by the given size in every direction and works well for outlines and focus rings. The shadow color has `0.1` opacity.

```scss
@function flat-shadow($size, $color) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$size`{v} | *var\<length\>*{t}, *length*{t} | The spread size |
| `$color`{v} | *var\<color\>*{t}, *color*{t} | The shadow color |

:::::: appendix

## Appendix

For **special use cases**, the following helpers *validate values*{u} and perform *type checks*{u}.

### Check Type

Checks whether a value *matches a specific Sass type* and returns a boolean.

```scss
@function is-bool($value) {}
@function is-number($value) {}
@function is-string($value) {}
@function is-color($value) {}
@function is-list($value) {}
@function is-map($value) {}
@function is-function($value) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *any*{t} | The value to check |

### Check Nullable Type

Checks whether a value is `null`{d} or *matches a specific Sass type*.

```scss
@function is-nullable-bool($value) {}
@function is-nullable-number($value) {}
@function is-nullable-string($value) {}
@function is-nullable-color($value) {}
@function is-nullable-list($value) {}
@function is-nullable-map($value) {}
@function is-nullable-function($value) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *any*{t} | The value to check |

### Assert Value

Returns `$value`{v} when *it is valid*. Otherwise, returns `$fallback`{v} when the *fallback is valid*.

```scss
@function assert-bool($value, $caller, $param, $fallback) {}
@function assert-number($value, $caller, $param, $fallback) {}
@function assert-string($value, $caller, $param, $fallback) {}
@function assert-color($value, $caller, $param, $fallback) {}
@function assert-list($value, $caller, $param, $fallback) {}
@function assert-map($value, $caller, $param, $fallback) {}
@function assert-function($value, $caller, $param, $fallback) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *any*{t} | The value to validate |
| `$caller`{v} | *string*{t} | The calling function, used in the error message |
| `$param`{v} | *string*{t} | The parameter name, used in the error message |
| `$fallback`{v} | *\<T\>*{t} | The value returned when `$value`{v} is invalid |

::: error
Throw error if neither `$value` nor `$fallback` is valid.
:::

### Assert Nullable Value

Returns `$value`{v} when it *is valid* or `null`{d}. Otherwise, returns `$fallback`{v} when the fallback *is valid* or `null`{d}.

```scss
@function assert-nullable-bool($value, $caller, $param, $fallback) {}
@function assert-nullable-number($value, $caller, $param, $fallback) {}
@function assert-nullable-string($value, $caller, $param, $fallback) {}
@function assert-nullable-color($value, $caller, $param, $fallback) {}
@function assert-nullable-list($value, $caller, $param, $fallback) {}
@function assert-nullable-map($value, $caller, $param, $fallback) {}
@function assert-nullable-function($value, $caller, $param, $fallback) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$value`{v} | *any*{t} | The value to validate |
| `$caller`{v} | *string*{t} | The calling function, used in the error message |
| `$param`{v} | *string*{t} | The parameter name, used in the error message |
| `$fallback`{v} | *\<T\>*{t} | The value returned when `$value`{v} is invalid or `null`{d} |

::: error
Throw error if neither `$value` nor `$fallback` is valid or `null`.
:::

::::::
