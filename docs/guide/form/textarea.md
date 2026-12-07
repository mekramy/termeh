---
description: Style multi-line text inputs with color modifier classes, invalid and disabled states in a Termeh project.
---

# Textarea Module

**Textarea**{k} applies consistent styling to HTML textarea elements with a *themed border*, *background*, *placeholder*, and *scrollbar*, along with *color* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="6rem">
    <div class="demo">
      <fieldset>
        <div class="field is-required">
          <label for="some">Primary Textarea:</label>
          <textarea placeholder="Please enter your comment"></textarea>
          <div class="help">This is a help block</div>
        </div>
        <div class="field is-required is-failed">
          <label for="some">Invalid Textarea:</label>
          <textarea class="is-shade"></textarea>
          <div class="error">This is a error block</div>
        </div>
        <div class="field is-required is-disabled">
          <label for="some">Disabled Textarea:</label>
          <textarea></textarea>
        </div>
      </fieldset>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<fieldset>
  <div class="field is-required">
    <label for="some">Primary Textarea:</label>
    <textarea placeholder="Please enter your comment"></textarea>
    <div class="help">This is a help block</div>
  </div>
  <div class="field is-required is-failed">
    <label for="some">Invalid Textarea:</label>
    <textarea class="is-shade"></textarea>
    <div class="error">This is a error block</div>
  </div>
  <div class="field is-required is-disabled">
    <label for="some">Disabled Textarea:</label>
    <textarea></textarea>
  </div>
</fieldset>
```

:::

## Usage

The `use-textarea` mixin emits the *textarea*{u} styles along with its *modifiers*.

::: signature

```scss
@mixin use-textarea($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-textarea(("primary", "error"));
```

:::

::: mod
This module is registered as `form-textarea` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Modifiers

The `textarea`{h} element supports the following *modifier*{u} classes:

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
| `padding`{a} | `control`{d} | Textarea padding |
| `radius`{a} | `normal`{d} | Textarea border radius |
| `line-height`{a} | `normal`{d} | Text line height |
| `input`{a} | `placeholder-size`{d} | Placeholder font size |
| `input`{a} | `placeholder-weight`{d} | Placeholder font weight |
| `input`{a} | `disabled-opacity`{d} | Disabled content opacity |

> This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `error`{d} | Invalid-state border color |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `base`{a} | `accent`{d} | Focus border and scrollbar accent color |
| `input`{a} | `base`{a} | `background`{d} | Textarea background color |
| `input`{a} | `base`{a} | `border`{d} | Textarea border color |
| `input`{a} | `base`{a} | `placeholder`{d} | Placeholder text color |
| `input`{a} | `base`{a} | `disabled-border`{d} | Disabled border color |
| `input`{a} | `base`{a} | `disabled-foreground`{d} | Disabled text color |
| `input`{a} | `base`{a} | `disabled-background`{d} | Disabled background color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `$palette`{i} | `accent`{d} | Focus border and scrollbar accent color |

::::::
