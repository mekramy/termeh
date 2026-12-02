---
description: Include the Termeh generic base, image, and table styles in a project with the use-generic mixin.
---

# Introduction to the Generic Module

The __generic module__{k} provides base styles for consistent web applications, including a *reset* and styles for *headings*, *images*, and *tables*, along with *image sizes* and *table colors* modifier classes.

## Use Generic

The `use-generic` mixin emits the generic base styles along with modifier classes for selected *image sizes* and *table colors*.

::: signature

```scss
@mixin use-generic($image-sizes: null, $table-colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$image-sizes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Image sizes to include in modifier classes |
| `$table-colors`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Table colors to include in modifier classes |

```scss
@include termeh.use-generic();
@include termeh.use-generic(("small" "large"), ("primary"));
```

:::

::: mod
You can also use the generic module __independently__, as explained in the following sections.
:::
