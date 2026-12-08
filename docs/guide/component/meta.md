---
description: Show secondary information as muted inline text with size and color modifier classes in a Termeh project.
---

# Meta Module

**Meta**{k} provides a muted inline style for secondary text with options for *colors* and *sizes* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="center" style="height: 5rem">
      <div class="gaper is-auto">
        <div class="meta">Default</div>
        <div class="meta is-primary">Primary</div>
        <div class="meta is-success">Success</div>
        <div class="meta is-berry">Berry</div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="gaper is-auto">
  <div class="meta">Default</div>
  <div class="meta is-primary">Primary</div>
  <div class="meta is-success">Success</div>
  <div class="meta is-berry">Berry</div>
</div>
```

:::

## Usage

The `use-meta` mixin emits the `.meta`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-meta($colors: null, $sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *[string]*{t}, *all*{t}, *null*{t} | Colors to include in color modifier classes |
| `$sizes`{v} | *[string]*{t}, *all*{t}, *null*{t} | Sizes to include in size modifier classes |

```scss
@include termeh.use-meta(("primary", "green"), ("small", "medium"));
```

:::

::: mod
This module is registered as `meta` in the Termeh *module system* and requires the `reset` and `element` modules to be included first.
:::

## Children

The `.meta`{c} class inherits from [Element](/guide/component/element) and supports all of its child elements.

## Modifiers

The `.meta`{c} class supports the following *modifier*{u} classes:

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
| `component`{a} | `meta-size`{d} | Text size |
| `component`{a} | `meta-weight`{d} | Text weight |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `base`{a} | `muted`{d} | Text color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `muted`{d} | Text color |

::::::
