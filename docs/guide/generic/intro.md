---
description: Include the Termeh generic base, image, and table styles in a project with the use-generic mixin.
---

# Introduction to the Generic Module

Termeh provides the __generic module__, a foundation of base styles for consistent web applications. It includes a *reset*, *theme-based element styles*, *default heading styles*, and *standardized image and table templates*.

## Use Generic

Include the generic styles with the `use-generic` mixin. Pass *image size* and *table color* names to generate their related modifier classes.

::: signature

```scss
@mixin use-generic($image-sizes: null, $table-colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$image-sizes` | *list\<string\>*, *all*, *null* | Image size names to generate |
| `$table-colors` | *list\<string\>*, *all*, *null* | Table color names to generate |

```scss
@include termeh.use-generic();
@include termeh.use-generic(("small" "large"), ("primary"));
```

:::

::: tip
The generic module can also be used __independently__, as explained in the following sections.
:::
