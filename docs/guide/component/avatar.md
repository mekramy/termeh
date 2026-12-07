---
description: Display user images or initials as round or square avatars with rings, status dots, size and color modifier classes in a Termeh project.
---

# Avatar Module

**Avatar**{k} provides round or square frames for `<img>`{-}, `<svg>`{-}, and initials with options for *rings*, *status dots*, and *loading*, along with *size* and *color* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <div class="center">
        <div class="gaper is-auto">
          <div class="avatar has-ring is-green">
            <img src="/assets/image.png" alt="John Doe" />
          </div>
          <div class="avatar is-square">
            <img src="/assets/image.png" alt="John Doe" />
          </div>
          <div class="avatar is-green is-loading">
            <img src="/assets/image.png" alt="John Doe" />
          </div>
          <div class="avatar is-large is-green has-status">
            <img src="/assets/image.png" alt="John Doe" />
          </div>
          <div class="avatar is-square is-large">
            <img src="/assets/image.png" alt="John Doe" />
          </div>
          <div class="avatar is-large is-loading">
            <img src="/assets/image.png" alt="John Doe" />
          </div>
          <div class="avatar is-green">
            <span>J</span>
          </div>
          <div class="avatar is-maroon has-status">
            <span>A</span>
          </div>
          <div class="avatar is-primary is-square is-large has-status">
            <span>A</span>
          </div>
          <div class="avatar is-indigo is-square is-loading">
            <span>J</span>
          </div>
        </div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="avatar has-ring is-green">
  <img src="/assets/image.png" alt="John Doe" />
</div>
<div class="avatar is-square">
  <img src="/assets/image.png" alt="John Doe" />
</div>
<div class="avatar is-green is-loading">
  <img src="/assets/image.png" alt="John Doe" />
</div>
<div class="avatar is-large is-green has-status">
  <img src="/assets/image.png" alt="John Doe" />
</div>
<div class="avatar is-green">
  <span>J</span>
</div>
<div class="avatar is-primary is-square is-large has-status">
  <span>A</span>
</div>
```

:::

## Usage

The `use-avatar` mixin emits the `.avatar`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-avatar($colors: null, $sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |
| `$sizes`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Sizes to include in size modifier classes |

```scss
@include termeh.use-avatar(("primary", "green"), ("small", "large"));
```

:::

::: mod
This module is registered as `avatar` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `.avatar`{c} class accepts the following *child*{u} elements:

- `span`{h}: Creates a text avatar that displays initials (*one or two letters*).
- `img`{h}: Creates an image avatar. The image is fitted and cropped to the avatar frame.
- `svg`{h}: Creates an image avatar. The SVG is fitted and cropped to the avatar frame.

## Modifiers

The `.avatar`{c} class supports the following *modifier*{u} classes:

- `has-ring`{m}: Draws a ring around the avatar.
- `has-status`{m}: Adds a status dot at the bottom end corner.
- `is-square`{m}: Uses the normal corner radius instead of a circle.
- `is-loading`{m}: Hides the content, shows a loader, and locks the avatar.
- `is-disabled`{m}: Applies the disabled style, shows images in grayscale. *Also applied when the element or any ancestor matches `:disabled`{-} or `.is-disabled`{-}*.

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color modifier class for the specified color.

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

::::::

:::::: block Size Modifiers

Each size passed to `$sizes`{v} emits a modifier class:

- `is-{$size}`{m}: Sets width and height for the given size.

::: see
See [Default Sizes](/guide/config/sizes) to learn about the sizes Termeh registers by default.
:::

::::::

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `radius`{a} | `normal`{d} | Corner radius of square avatars |
| `radius`{a} | `circle`{d} | Corner radius of round avatars and status dot |
| `text`{a} | `strong-weight`{d} | Initials text weight |
| `decorator`{a} | `thickness`{d} | Ring and status dot border thickness |
| `component`{a} | `height`{d} | Avatar width and height |
| `component`{a} | `disabled-opacity`{d} | Opacity when disabled |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `base`{a} | `light-accent`{d} | Ring and status dot color |
| `component`{a} | `base`{a} | `light-foreground`{d} | Text and loader color |
| `component`{a} | `base`{a} | `light-background`{d} | Background color |
| `component`{a} | `base`{a} | `disabled-foreground`{d} | Text color when disabled |
| `component`{a} | `base`{a} | `disabled-background`{d} | Background color when disabled |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `light-accent`{d} | Ring and status dot color |
| `component`{a} | `$palette`{i} | `light-foreground`{d} | Text and loader color |
| `component`{a} | `$palette`{i} | `light-background`{d} | Background color |

::::::
