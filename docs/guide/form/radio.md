---
description: Style radio inputs with color modifier classes, invalid and disabled states in a Termeh project.
---

# Radio Module

**Radio**{k} provides a styled radio button with *selected dots*, *focus*, *invalid*, and *disabled* states, along with *color* modifier classes.

::: tip
`.radio` class should be used on a `<label>` element.
:::

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="2.5rem">
    <div class="demo">
      <div class="center">
        <div class="gaper is-auto is-large-gap">
          <label class="radio">
            <input type="radio" checked />
            Default
          </label>
          <label class="radio is-shade">
            <input type="radio" checked />
            Shade
          </label>
          <label class="radio is-failed">
            <input type="radio" checked />
            Invalid
          </label>
          <label class="radio is-disabled">
            <input type="radio" checked />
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
  <label class="radio">
    <input type="radio" checked />
    Default
  </label>
  <label class="radio is-shade">
    <input type="radio" checked />
    Shade
  </label>
  <label class="radio is-failed">
    <input type="radio" checked />
    Invalid
  </label>
  <label class="radio is-disabled">
    <input type="radio" checked />
    Disabled
  </label>
</div>
```

:::

## Usage

The `use-radio` mixin emits the `.radio`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-radio($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-radio(("primary", "error"));
```

:::

::: mod
This module is registered as `form-radio` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `.radio`{c} class accepts the following *child*{u} element:

- `<input type="radio">`{m}: Renders the radio circle and shows a dot when selected.

## Modifiers

The `.radio`{c} class supports the following *modifier*{u} classes:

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
| `input`{a} | `height`{d} | Radio label row height |
| `input`{a} | `checkbox`{d} | Radio control width and height |
| `input`{a} | `disabled-opacity`{d} | Disabled radio opacity |
| `gap`{a} | `micro`{d} | Space between the radio and its label |
| `radius`{a} | `circle`{d} | Radio and selected dot border radius |

> This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `error`{d} | Invalid-state radio border and selected dot color |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `base`{a} | `accent`{d} | Focus border and selected dot color |
| `input`{a} | `base`{a} | `border`{d} | Radio border color |
| `input`{a} | `base`{a} | `disabled-border`{d} | Disabled radio border color |
| `input`{a} | `base`{a} | `disabled-foreground`{d} | Disabled label and selected dot color |
| `input`{a} | `base`{a} | `disabled-background`{d} | Disabled radio background color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `$palette`{i} | `accent`{d} | Focus border and selected dot color |

::::::
