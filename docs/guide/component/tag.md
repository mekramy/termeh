---
description: Display labels as tags with icon, action, rounded, loading, size, and color modifier classes in a Termeh project.
---

# Tag Module

**Tag**{k} provides short labels, statuses, and small actions with support for *icons*, *actions*, and *loading states*, along with *color* and *size* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <div class="wrapper is-center-justified">
        <div class="tag">Default</div>
        <div class="tag is-rounded is-loading is-primary">Loading</div>
        <div class="tag is-disabled">Disabled</div>
      </div>
      <br />
      <div class="wrapper is-center-justified">
        <div class="tag is-icon is-maroon">
          <span class="icon"><!--@include: ../icon.svg--></span>
        </div>
        <button class="tag is-icon is-rounded is-action">
          <span class="icon"><!--@include: ../icon.svg--></span>
        </button>
        <div class="tag is-icon is-rounded is-indigo is-loading">
          <span class="icon"><!--@include: ../icon.svg--></span>
        </div>
        <div class="tag is-icon is-rounded is-disabled">
          <span class="icon"><!--@include: ../icon.svg--></span>
        </div>
      </div>
      <br />
      <div class="wrapper is-center-justified">
        <button class="tag is-iconic is-action is-primary">
          <span class="icon"><!--@include: ../icon.svg--></span>
          <span>Iconic</span>
        </button>
        <div class="tag is-iconic is-loading is-rounded is-maroon">
          <span class="icon"><!--@include: ../icon.svg--></span>
          <span>Iconic</span>
        </div>
        <div class="tag is-iconic is-maroon is-disabled">
          <span class="icon"><!--@include: ../icon.svg--></span>
          <span>Iconic</span>
        </div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="wrapper is-center-justified">
  <div class="tag">Default</div>
  <div class="tag is-rounded is-loading is-primary">Loading</div>
  <div class="tag is-disabled">Disabled</div>
</div>
<br />
<div class="wrapper is-center-justified">
  <div class="tag is-icon is-maroon">
    <span class="icon">...</span>
  </div>
  <button class="tag is-icon is-rounded is-action">
    <span class="icon">...</span>
  </button>
  <div class="tag is-icon is-rounded is-indigo is-loading">
    <span class="icon">...</span>
  </div>
  <div class="tag is-icon is-rounded is-disabled">
    <span class="icon">...</span>
  </div>
</div>
<br />
<div class="wrapper is-center-justified">
  <button class="tag is-iconic is-action is-primary">
    <span class="icon">...</span>
    <span>Iconic</span>
  </button>
  <div class="tag is-iconic is-loading is-rounded is-maroon">
    <span class="icon">...</span>
    <span>Iconic</span>
  </div>
  <div class="tag is-iconic is-maroon is-disabled">
    <span class="icon">...</span>
    <span>Iconic</span>
  </div>
</div>
```

:::

## Usage

The `use-tag` mixin emits the `.tag`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-tag($colors: null, $sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |
| `$sizes`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Sizes to include in size modifier classes |

```scss
@include termeh.use-tag(("primary", "success"), ("small", "medium"));
```

:::

::: mod
This module is registered as `tag` in the Termeh *module system* and requires the `reset` and `element` modules to be included first.
:::

## Children

The `.tag`{c} class inherits from [Element](/guide/component/element) and supports all of its child elements.

## Modifiers

The `.tag`{c} class supports the following *modifier*{u} classes:

- `is-icon`{m}: Makes the tag a fixed square for a single icon.
- `is-action`{m}: Makes the tag clickable, with a pointer cursor, a hover background, and a focus outline.
- `is-rounded`{m}: Applies the rounded border radius, or a circular one with `is-icon`{-}.
- `is-loading`{m}: Locks the tag and replaces its text with a loader. With `is-iconic`{-}, the loader replaces the icon.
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
| `radius`{a} | `normal`{d} | Corner radius of tags |
| `radius`{a} | `circle`{d} | Corner radius of rounded icon tags |
| `radius`{a} | `rounded`{d} | Corner radius of rounded tags |
| `decorator`{a} | `thickness`{d} | Focus outline thickness |
| `component`{a} | `height`{d} | Tag height |
| `component`{a} | `meta-size`{d} | Tag text size |
| `component`{a} | `meta-weight`{d} | Tag text weight |
| `component`{a} | `light-opacity`{d} | Background opacity |
| `component`{a} | `outline-opacity`{d} | Focus outline opacity |
| `component`{a} | `disabled-opacity`{d} | Opacity when disabled |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `base`{a} | `light-accent`{d} | Focus outline color |
| `component`{a} | `base`{a} | `light-foreground`{d} | Text and loader color |
| `component`{a} | `base`{a} | `light-background`{d} | Background color |
| `component`{a} | `base`{a} | `light-hover`{d} | Hover background of action tags |
| `component`{a} | `base`{a} | `disabled-foreground`{d} | Text color when disabled |
| `component`{a} | `base`{a} | `disabled-background`{d} | Background color when disabled |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$name`{i} | `light-accent`{d} | Focus outline color |
| `component`{a} | `$name`{i} | `light-foreground`{d} | Text and loader color |
| `component`{a} | `$name`{i} | `light-background`{d} | Background color |
| `component`{a} | `$name`{i} | `light-hover`{d} | Hover background of action tags |

::::::
