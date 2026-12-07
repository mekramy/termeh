---
description: Build page and section headers with titles, subtitles, thumbnails, decorators, and gap and color modifier classes in a Termeh project.
---

# Header Module

**Header**{k} provides a layout that combines an optional thumbnail with a stack of titles and subtitles, with options for *gap* and *color* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="4rem">
    <div class="demo">
      <div class="header">
        <div class="icon is-massive thumbnail">
          <img src="/assets/image.png" class="is-circular" alt="" />
        </div>
        <div class="headers">
          <h1>Main Title</h1>
          <h3>
            <span>Muted Subtitle</span>
            <span class="filler"></span>
            <strong>Strong Item</strong>
          </h3>
        </div>
      </div>
    </div>
    <div class="demo">
      <div class="header is-centered is-primary">
        <div class="headers">
          <h2>Centered Header</h2>
          <h6>Muted Subtitle</h6>
        </div>
      </div>
    </div>
    <div class="demo">
      <div class="header is-decorated">
        <div class="headers">
          <h2>Main Title</h2>
          <h5>Decorated Header</h5>
        </div>
      </div>
    </div>
    <div class="demo">
      <div class="header is-maroon is-decorated">
        <div class="icon is-massive thumbnail">
          <img src="/assets/image.png" alt="" />
        </div>
        <div class="headers">
          <h2>Colorized Header</h2>
          <h5>Decorated Header</h5>
        </div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="header">
  <div class="thumbnail">[img]</div>
  <div class="headers">
    <h2>Main Title</h2>
    <h4>Sub Title</h4>
  </div>
</div>
<div class="header is-decorated">
  <div class="headers">
    <h2>Main Title</h2>
    <h5>Decorated Header</h5>
  </div>
</div>
<div class="header is-centered is-primary">
  <div class="headers">
    <h2>Centered Header</h2>
    <h6>Muted Subtitle</h6>
  </div>
</div>
<div class="header is-indigo is-decorated">
  <div class="thumbnail">[icon]</div>
  <div class="headers">
    <h2>Colorized Header</h2>
    <h4>Adjustable Spacing</h4>
  </div>
</div>
```

:::

## Usage

The `use-header` mixin emits the `.header`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-header($colors: null, $gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *[string]*{t}, *all*{t}, *null*{t} | Colors to include in color modifier classes |
| `$gaps`{v} | *[string]*{t}, *all*{t}, *null*{t} | Gaps to include in gap modifier classes |

```scss
@include termeh.use-header(("primary", "indigo"), ("small", "large"));
```

:::

::: mod
This module is registered as `header` in the Termeh *module system* and requires the `reset`, `base-heading`, and `element` modules to be included first.
:::

## Children

The `.header`{c} class accepts the following *child*{u} elements:

- `.thumbnail`{e}: Holds an icon or image beside the titles.
- `.headers`{e}: Holds the titles and takes the remaining width.

The `.headers`{c} child accepts the following *child*{u} elements:

- `<h1>`{e}, `<h2>`{e}: Primary titles with a strong font weight.
- `<h3>`{e}, `<h4>`{e}: Secondary titles with the muted color and the *meta* text size and weight.
- `<h5>`{e}, `<h6>`{e}: Secondary titles with the muted color and the *meta* text size and weight and reduced opacity.

The `<h1>`{e} - `<h6>`{e} elements inherit from [Element](/guide/component/element) and support all of its child elements.

## Modifiers

The `.header`{c} class supports the following *modifier*{u} classes:

- `is-decorated`{m}: Adds an accent border on the start side.
- `is-centered`{m}: Centers the text and the content of the titles.
- `is-paddingless`{m}: Removes the padding of the header.
- `is-marginless`{m}: Removes the bottom margin of the header.

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color modifier class for the specified color.

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

::::::

:::::: block Gap Modifiers

Each gap passed to `$gaps`{v} emits a modifier class:

- `is-{$gap}-gap`{m}: Sets the gap between the thumbnail and the titles, and the padding of the header.

::: see
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

Any `child`{h} element inside `<h1>`{e} - `<h6>`{e} supports the following *modifier*{u} class:

- `filler`{m}: Grows to fill the remaining space of its row.

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `macro`{d} | Header gap and bottom margin |
| `line-height`{a} | `normal`{d} | Title line height |
| `text`{a} | `strong-weight`{d} | Primary title text weight |
| `decorator`{a} | `thickness`{d} | Decorator thickness |
| `component`{a} | `meta-size`{d} | Secondary title text size |
| `component`{a} | `meta-weight`{d} | Secondary title text weight |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `base`{a} | `accent`{d} | Decorator color |
| `component`{a} | `base`{a} | `muted`{d} | Secondary title text color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `accent`{d} | Decorator color |

::::::
