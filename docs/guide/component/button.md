---
description: Style buttons with simple, light, icon, rounded, loading, size, and color modifier classes and group them in a button bar in a Termeh project.
---

# Button Module

**Button**{k} provides simple and light styles, icon and rounded shapes, and loading and disabled states, with options for *color* and *size* modifier classes.

::: warn
`.button` class could wrapped in `.buttons` container to get automatic spacing and alignment.
:::

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="2rem">
    <div class="demo">
      <div class="buttons">
        <button class="button is-light">Default</button>
        <button class="button">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
          <span>Icon</span>
        </button>
        <button class="button is-loading">Loading</button>
        <button class="button is-simple is-cta">Simple CTA</button>
        <button class="button is-disabled">Disabled</button>
      </div>
    </div>
    <div class="demo">
      <div class="buttons">
        <button class="button is-light is-primary">Primary</button>
        <button class="button is-primary">
          <span>Icon</span>
        </button>
        <button class="button is-primary is-loading">Loading</button>
        <button class="button is-simple is-primary is-cta">Simple CTA</button>
        <button class="button is-primary is-disabled">Disabled</button>
      </div>
    </div>
    <div class="demo">
      <div class="buttons">
        <button class="button is-light is-indigo">Indigo</button>
        <button class="button is-indigo">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
          <span>Icon</span>
        </button>
        <button class="button is-indigo is-loading">Loading</button>
        <button class="button is-simple is-indigo is-cta">Simple CTA</button>
        <button class="button is-indigo is-disabled">Disabled</button>
      </div>
    </div>
    <div class="demo">
      <div class="buttons">
        <button class="button is-light is-maroon is-rounded">Cherry</button>
        <button class="button is-maroon is-rounded">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
          <span>Icon</span>
        </button>
        <button class="button is-maroon is-rounded is-loading">Loading</button>
        <button class="button is-simple is-maroon is-rounded is-cta">Simple CTA</button>
        <button class="button is-maroon is-rounded is-disabled">Disabled</button>
      </div>
    </div>
    <div class="demo">
      <div class="buttons">
        <button class="button is-icon is-maroon">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
        </button>
        <button class="button is-icon is-rounded">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
        </button>
        <button class="button is-icon is-rounded is-indigo is-loading">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
        </button>
        <button class="button is-iconic is-primary">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
          <span>Iconic</span>
        </button>
        <button class="button is-iconic is-loading is-maroon">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
          <span>Iconic</span>
        </button>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="buttons">
  <button class="button">Default</button>
  <button class="button is-simple">Simple</button>
  <button class="button is-rounded">Rounded</button>
  <button class="button is-loading">Loading</button>
  <button class="button is-primary">Primary</button>
  <button class="button is-error is-light">Error Light</button>
  <div class="filler"></div>
  <button class="button is-icon is-rounded">
    <span class="icon">...</span>
  </button>
  <button class="button is-disabled">Disabled</button>
</div>
```

:::

## Usage

The `use-button` mixin emits the `.button`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-button($colors: null, $sizes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |
| `$sizes`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Sizes to include in size modifier classes |

```scss
@include termeh.use-button(("primary", "success"), ("small", "large"));
```

:::

::: mod
This module is registered as `button` in the Termeh *module system* and requires the `reset` and `element` modules to be included first.
:::

## Children

The `.button`{c} class inherits from [Element](/guide/component/element) and supports all of its child elements.

## Modifiers

The `.button`{c} class supports the following *modifier*{u} classes:

- `is-cta`{m}: Lets the button grow to fill the remaining space in `.buttons`{c} container.
- `is-icon`{m}: Makes the button a fixed square for a single icon.
- `is-simple`{m}: Uses a transparent background and the simple text color.
- `is-light`{m}: Uses the light colors of the selected color. *Use it together with a color modifier class*.
- `is-rounded`{m}: Applies the rounded border radius, or a circular one with `is-icon`{-}.
- `is-loading`{m}: Locks the button and replaces its text with a loader. With `is-iconic`{-}, the loader replaces the icon.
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

Any `child`{h} element inside `.buttons`{c} container supports the following *modifier*{u} class:

- `filler`{m}: Makes the element grow to fill the remaining space within the `.buttons`{-} container.

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `radius`{a} | `normal`{d} | Corner radius of buttons |
| `radius`{a} | `circle`{d} | Corner radius of rounded icon buttons |
| `radius`{a} | `rounded`{d} | Corner radius of rounded buttons |
| `decorator`{a} | `thickness`{d} | Focus outline thickness and base for group gap and padding |
| `component`{a} | `height`{d} | Button height |
| `component`{a} | `button-opacity`{d} | Button background opacity |
| `component`{a} | `light-opacity`{d} | Light opacity, read but not used in the styles |
| `component`{a} | `outline-opacity`{d} | Focus outline opacity |
| `component`{a} | `disabled-opacity`{d} | Opacity when disabled |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `base`{a} | `simple-accent`{d} | Focus outline color of simple buttons |
| `component`{a} | `base`{a} | `simple-text`{d} | Text and loader color of simple buttons |
| `component`{a} | `base`{a} | `simple-hover`{d} | Hover background of simple buttons |
| `component`{a} | `base`{a} | `light-accent`{d} | Focus outline color |
| `component`{a} | `base`{a} | `light-foreground`{d} | Text and loader color |
| `component`{a} | `base`{a} | `light-background`{d} | Background color |
| `component`{a} | `base`{a} | `light-hover`{d} | Hover background color |
| `component`{a} | `base`{a} | `disabled-foreground`{d} | Text color when disabled |
| `component`{a} | `base`{a} | `disabled-background`{d} | Background color when disabled |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `accent`{d} | Focus outline color |
| `component`{a} | `$palette`{i} | `accent-foreground`{d} | Text and loader color |
| `component`{a} | `$palette`{i} | `accent-background`{d} | Background color |
| `component`{a} | `$palette`{i} | `accent-hover`{d} | Hover background color |
| `component`{a} | `$palette`{i} | `simple-accent`{d} | Focus outline color of simple buttons |
| `component`{a} | `$palette`{i} | `simple-text`{d} | Text and loader color of simple buttons |
| `component`{a} | `$palette`{i} | `simple-hover`{d} | Hover background of simple buttons |
| `component`{a} | `$palette`{i} | `light-accent`{d} | Focus outline color of light buttons |
| `component`{a} | `$palette`{i} | `light-foreground`{d} | Text and loader color of light buttons |
| `component`{a} | `$palette`{i} | `light-background`{d} | Background color of light buttons |
| `component`{a} | `$palette`{i} | `light-hover`{d} | Hover background of light buttons |

::::::
