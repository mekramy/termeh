---
outline: deep
description: Style images with centering, rounded or circular borders, and size-based widths in a Termeh project.
---

# Image Module

> __Sizes__{data-type="sizes" title="This module supports size modifiers"}

Termeh styles `img` elements with modifier classes for *centering*, *rounded* or *circular* borders, and *widths* taken from your registered sizes.

## Use Image

The `use-image()` mixin emits the image styles and a width modifier class for each selected size.

::: signature

```scss
@mixin use-image($sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$sizes` | *list\<string\>*, *"all"*, *null* | Size names to add width modifier classes for |

```scss
@include termeh.use-image($sizes: "all");
```

:::

::: tip
This module is registered as `base-image` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview>
  <div class="demo">
  <div class="center" style="height: 10rem">
      <div class="gaper is-auto is-center-aligned is-center-justified">
        <img src="/assets/image.png" alt="" style="height: 5rem" class="is-circular" />
        <img src="/assets/image.png" alt="" style="height: 5rem" class="is-rounded" />
        <img src="/assets/image.png" alt="" class="is-massive" />
        <img src="/assets/image.png" alt="" class="is-large" />
        <img src="/assets/image.png" alt="" class="is-medium" />
        <img src="/assets/image.png" alt="" class="is-small" />
      </div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<img src="/assets/dog.png" style="height: 5rem" class="is-circular" />
<img src="/assets/dog.png" style="height: 5rem" class="is-rounded" />
<img src="/assets/dog.png" class="is-massive" />
<img src="/assets/dog.png" class="is-large" />
<img src="/assets/dog.png" class="is-medium" />
<img src="/assets/dog.png" class="is-small" />
```

:::

## Modifiers

- `is-centered`: Centers the image horizontally.
- `is-rounded`: Applies the normal border radius.
- `is-circular`: Applies the circular border radius.

## Sizes

The `$sizes` parameter generates an `is-{size}` modifier class for each selected size, which sets the image width. Size names come from the sizes registered in your Termeh configuration. Pass `"all"` to generate a modifier class for every registered size.

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- The image module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `radius` | `normal` | Border radius of rounded images |
| `radius` | `circle` | Border radius of circular images |

::::::
