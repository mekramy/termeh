---
description: Style links with an animated underline, loading and disabled states, and size and color modifier classes in a Termeh project.
---

# Link Module

**Link**{k} provides animated underline styling with *loading* and *disabled* states, along with options for *size* and *color* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="center" style="height: 5rem">
      <div class="gaper is-auto">
        <a class="link">Default Link</a>
        <a class="link is-shade">Shade Link</a>
        <a class="link is-success">Success Link</a>
        <a class="link is-berry is-loading">Berry Link</a>
        <a class="link is-disabled">Disabled Link</a>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="gaper is-auto">
  <a class="link">Default Link</a>
  <a class="link is-shade">Shade Link</a>
  <a class="link is-success">Success Link</a>
  <a class="link is-berry is-loading">Berry Link</a>
  <a class="link is-disabled">Disabled Link</a>
</div>
```

:::

## Usage

The `use-link` mixin emits the `.link`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-link($colors: null, $sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *[string]*{t}, *all*{t}, *null*{t} | Colors to include in color modifier classes |
| `$sizes`{v} | *[string]*{t}, *all*{t}, *null*{t} | Sizes to include in size modifier classes |

```scss
@include termeh.use-link(("primary", "green"), ("small", "large"));
```

:::

::: mod
This module is registered as `link` in the Termeh *module system* and requires the `reset` and `element` modules to be included first.
:::

## Children

The `.link`{c} class inherits from [Element](/guide/component/element) and supports all of its child elements.

## Modifiers

The `.link`{c} class supports the following *modifier*{u} classes:

- `is-loading`{m}: Hides the text, shows a loader, and locks the link.
- `is-disabled`{m}: Applies the disabled style. *Also applied when the element or any ancestor matches `:disabled`{-} or `.is-disabled`{-}*.

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color modifier class for the specified color.

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

::::::

:::::: block Size Modifiers

Each size passed to `$sizes`{v} emits a modifier class:

- `is-{$size}`{m}: Sets the font size for the specified size.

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
| `component`{a} | `height`{d} | Link height |
| `component`{a} | `meta-size`{d} | Link text size |
| `component`{a} | `meta-weight`{d} | Link text weight |
| `component`{a} | `disabled-opacity`{d} | Opacity when disabled |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `base`{a} | `accent`{d} | Loader color |
| `component`{a} | `base`{a} | `accent-text`{d} | Link text color |
| `component`{a} | `base`{a} | `disabled-text`{d} | Text color when disabled |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `accent`{d} | Loader color |
| `component`{a} | `$palette`{i} | `accent-text`{d} | Link text color |

::::::
