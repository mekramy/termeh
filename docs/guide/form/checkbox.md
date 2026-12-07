---
description: Style checkbox inputs with color modifier classes, invalid and disabled states in a Termeh project.
---

# Checkbox Module

**Checkbox**{k} provides styled checkbox inputs with *custom checkmarks*, *focus*, *invalid*, and *disabled* states, along with *color* modifier classes.

::: tip
`.checkbox` class should be used on a `<label>` element.
:::

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="2.5rem">
    <div class="demo">
      <div class="center">
        <div class="gaper is-auto is-large-gap">
          <label class="checkbox">
            <input type="checkbox" checked />
            Default
          </label>
          <label class="checkbox is-shade">
            <input type="checkbox" checked />
            Shade
          </label>
          <label class="checkbox is-failed">
            <input type="checkbox" checked />
            Invalid
          </label>
          <label class="checkbox is-disabled">
            <input type="checkbox" checked />
            Disabled
          </label>
        </div>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="gaper is-auto">
  <label class="checkbox">
    <input type="checkbox" checked />
    Default
  </label>
  <label class="checkbox is-shade">
    <input type="checkbox" checked />
    Shade
  </label>
  <label class="checkbox is-failed">
    <input type="checkbox" checked />
    Invalid
  </label>
  <label class="checkbox is-disabled">
    <input type="checkbox" checked />
    Disabled
  </label>
</div>
```

:::

## Usage

The `use-checkbox` mixin emits the `.checkbox`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-checkbox($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-checkbox(("primary", "error"));
```

:::

::: mod
This module is registered as `form-checkbox` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `.checkbox`{c} class accepts the following *child*{u} element:

- `<input type="checkbox">`{m}: Renders the checkbox box and shows a checkmark when checked.

## Modifiers

The `.checkbox`{c} class supports the following *modifier*{u} classes:

- `is-failed`{m}: Applies the invalid style with a shake animation. *Also applied when the element or any ancestor matches `:invalid`{-} or `.is-invalid`{-}*.
- `is-disabled`{m}: Applies the disabled style and locks interaction. *Also applied when the element or any ancestor matches `:disabled`{-} or `.is-disabled`{-}*.

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color modifier class for the specified color.

::: see
See [Default Colors](/guide/config/colors) to learn about the colors Termeh registers by default.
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
| `gap`{a} | `micro`{d} | Space between the checkbox and its label |
| `radius`{a} | `normal`{d} | Checkbox border radius |
| `decorator`{a} | `thickness`{d} | Checkmark stroke thickness |
| `input`{a} | `height`{d} | Checkbox label row height |
| `input`{a} | `checkbox`{d} | Checkbox width and height |
| `input`{a} | `disabled-opacity`{d} | Disabled opacity |

> This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `error`{d} | Invalid-state checkbox background and border color |

> This module depends on these `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `error`{a} | `foreground`{d} | Invalid-state checkmark color |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `base`{a} | `accent`{d} | Focus and checked-state background and border color |
| `input`{a} | `base`{a} | `accent-foreground`{d} | Checkmark color |
| `input`{a} | `base`{a} | `border`{d} | Checkbox border color |
| `input`{a} | `base`{a} | `disabled-border`{d} | Disabled checkbox border color |
| `input`{a} | `base`{a} | `disabled-foreground`{d} | Disabled label and checkmark color |
| `input`{a} | `base`{a} | `disabled-background`{d} | Disabled checkbox background color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `$palette`{i} | `accent`{d} | Focus border and checked background color |
| `input`{a} | `$palette`{i} | `accent-foreground`{d} | Checkmark color |

::::::
