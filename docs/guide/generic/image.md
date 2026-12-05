---
outline: deep
description: Style images with centering, rounded or circular borders, and size-based widths in a Termeh project.
---

# Image Module

**Images**{k} applies consistent styling to HTML image elements with options for *horizontal centering* and *rounded* or *circular* corners, along with *size* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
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
</llm-exclude>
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

## Usage

The `use-image` mixin emits the *image*{u} styles along with its *modifiers*.

::: signature

```scss
@mixin use-image($sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$sizes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Sizes to include in modifier classes |

```scss
@include termeh.use-image($sizes: "all");
```

:::

::: mod
This module is registered as `base-image` in the Termeh *module system* and requires the `reset` module *to be included first*.
:::

## Modifiers

The `img`{h} element supports the following *modifier*{u} classes:

- `is-centered`{m}: Centers the image horizontally.
- `is-rounded`{m}: Applies the normal border radius.
- `is-circular`{m}: Applies the circular border radius.

:::::: block Size Modifiers

Each size passed to `$sizes`{v} emits a modifier class:

- `is-{$size}`{m}: Sets the image width for the given size.

::: see
See [Default Sizes](/guide/config/sizes) to learn about the sizes Termeh registers by default.
:::

::::::

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block Dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `radius`{a} | `normal`{d} | Border radius of rounded images |
| `radius`{a} | `circle`{d} | Border radius of circular images |

::::::
