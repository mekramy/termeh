---
description: Include the Termeh generic styles, covering reset, headings, images, and tables, with the use-generic mixin and its image size and table color modifier classes.
---

# Generic Modules

The **generic module**{k} provides base styles for consistent web applications, including a *reset*{u} and styles for *headings*{u}, *images*{u}, and *tables*{u}, along with *image sizes* and *table colors* modifier classes.

## Usage

The `use-generic` mixin emits the generic base styles along with modifier classes for selected *image sizes* and *table colors*.

::: signature

```scss
@mixin use-generic($image-sizes: null, $table-colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$image-sizes`{v} | *[string]*{t}, *all*{t}, *null*{t} | Image sizes to include in modifier classes |
| `$table-colors`{v} | *[string]*{t}, *all*{t}, *null*{t} | Table colors to include in modifier classes |

```scss
@include termeh.use-generic();
@include termeh.use-generic(("small" "large"), ("primary"));
```

:::

::: mod
You can also use the generic module **independently**, as explained in the following sections.
:::
