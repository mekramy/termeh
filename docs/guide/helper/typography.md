---
description: Apply text style, color, size, weight, and alignment modifier classes in a Termeh project.
---

# Text Helper Module

**Typography**{k} provides text styling with options for *colors*, *sizes*, *weights*, and *alignments*, along with modifier classes for *text style*.

## Use Text Helper

The `use-text-helper` mixin emits modifier classes for *italic*, *underline*, *line-through*, *no decoration*, *text case*, and *ellipsis*.

| Class | Description |
| -- | -- |
| `is-italic`{m} | Applies italic style |
| `is-underline`{m} | Underlines the text |
| `is-line-through`{m} | Strikes through the text |
| `is-undecorated`{m} | Removes text decoration |
| `is-capitalized`{m} | Capitalizes the first letter of each word |
| `is-lowercase`{m} | Transforms the text to lowercase |
| `is-uppercase`{m} | Transforms the text to uppercase |
| `is-ellipsis`{m} | Truncates overflowing text with an ellipsis on a single line |

```scss
@mixin use-text-helper() {}
```

```scss
@include termeh.use-text-helper();
```

::: mod
This module is registered as `text-helper` in the Termeh module system.
:::

## Use Text Colors

The `use-text-colors` mixin emits an colorize text modifier for each selected color.

| Class | Description |
| -- | -- |
| `is-{$palette}-color`{m} | Sets the *text color* and the *text selection colors* of that palette |

::: signature

```scss
@mixin use-text-colors($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in the modifier classes |

```scss
@include termeh.use-text-colors(("primary", "error"));
```

:::

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

::: mod
This module is registered as `text-colors` in the Termeh module system.
:::

:::::: block Dependencies

> Each *modifier class* uses the following Termeh `variant()`, where `$palette`{i} is the color name:

| Palette | Variant | Usage |
| -- | -- | -- |
| `$palette`{i} | `readable`{d} | Text color of each color |

::::::

## Use Text Sizes

The `use-text-sizes` mixin emits a text size modifier for each selected size.

| Class | Description |
| -- | -- |
| `is-{$size}-size`{m} | Sets the text size of the element |

::: signature

```scss
@mixin use-text-sizes($sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$sizes`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Sizes to include in the modifier classes |

```scss
@include termeh.use-text-sizes(("small", "large"));
```

:::

::: see
See [Default Sizes](/guide/config/sizes) to learn about the sizes Termeh registers by default.
:::

::: mod
This module is registered as `text-sizes` in the Termeh module system.
:::

## Use Text Weights

The `use-text-weights` mixin emits a font-weight modifier for each selected weight.

| Class | Description |
| -- | -- |
| `is-{$weight}-weight`{m} | Sets the font-weight of the element |

::: signature

```scss
@mixin use-text-weights($weights: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$weights`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Weights to include in the modifier classes |

```scss
@include termeh.use-text-weights(("normal", "bold"));
```

:::

::: deps
Available options: `lighter`, `light`, `normal`, `medium`, `semibold`, `bold`, and `bolder`.
:::

::: mod
This module is registered as `text-weights` in the Termeh module system.
:::

## Use Text Aligns

The `use-text-aligns` mixin emits a text align modifier for each selected aligns.

| Class | Description |
| -- | -- |
| `is-{$align}-align`{m} | Sets the text align of the element |

::: signature

```scss
@mixin use-text-aligns($aligns: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$aligns`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Alignments to include in the modifier classes |

```scss
@include termeh.use-text-aligns(("start", "center"));
```

:::

::: deps
Available options: `start`, `end`, `center`, and `justify`.
:::

::: mod
This module is registered as `text-aligns` in the Termeh module system.
:::
