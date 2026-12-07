---
description: Show a navigation trail with dividers and an active item, plus color modifier classes, in a Termeh project.
---

# Breadcrumb Module

**Breadcrumb**{k} provides a navigation trail with dividers and an active item, along with *color* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <div class="breadcrumb">
        <span>Home</span>
        <span class="divider">/</span>
        <span>Library</span>
        <span class="divider">/</span>
        <span class="active">Active Item</span>
      </div>
    </div>
    <div class="demo">
      <div class="breadcrumb is-green">
        <span>Home</span>
        <span class="divider">/</span>
        <span>Library</span>
        <span class="divider">/</span>
        <span class="active">Active (Green)</span>
      </div>
    </div>
    <div class="demo">
      <div class="breadcrumb is-maroon">
        <span>Home</span>
        <span class="divider">/</span>
        <span>Library</span>
        <span class="divider">/</span>
        <span class="active">Active (Maroon)</span>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="breadcrumb">
  <span>Home</span>
  <span class="divider">/</span>
  <span>Library</span>
  <span class="divider">/</span>
  <span class="active">Data</span>
</div>

<div class="breadcrumb is-green">
  <span>Home</span>
  <span class="divider">/</span>
  <span class="active">Library</span>
</div>
```

:::

## Usage

The `use-breadcrumb` mixin emits the `.breadcrumb`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-breadcrumb($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-breadcrumb(("primary", "green"));
```

:::

::: mod
This module is registered as `breadcrumb` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Modifiers

The `.breadcrumb`{c} class supports the following *modifier*{u} classes:

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color modifier class for the specified color.

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
:::

::::::

Any `child`{h} element supports the following *modifier*{u} classes:

- `active`{m}: Marks the current item as active.
- `divider`{m}: Marks the divider element, with muted text color and space around it.

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `micro`{d} | Space around dividers |
| `text`{a} | `strong-weight`{d} | Active item text weight |
| `component`{a} | `height`{d} | Item line height |
| `component`{a} | `meta-size`{d} | Breadcrumb text size |
| `component`{a} | `meta-weight`{d} | Breadcrumb text weight |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `base`{a} | `text`{d} | Item text color |
| `component`{a} | `base`{a} | `accent-text`{d} | Active item text color |
| `component`{a} | `base`{a} | `separator`{d} | Divider color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `accent-text`{d} | Active item text color |

::::::
