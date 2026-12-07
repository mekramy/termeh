---
description: Style select dropdowns with color modifier classes, option styling, and focus, invalid, and disabled states in a Termeh project.
---

# Select Module

**Select**{k} applies consistent styling to HTML select dropdown with a custom picker and *option styling*, along with *color* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <fieldset>
        <div class="field is-required">
          <label for="some">Primary Select:</label>
          <select>
            <option value="a">option a</option>
            <option value="b" disabled>option b</option>
            <option value="c">option c</option>
          </select>
          <div class="help">This is a help block</div>
        </div>
        <div class="field is-required is-failed">
          <label for="some">Invalid Select:</label>
          <select class="is-shade">
            <option value="a">option a</option>
            <option value="b">option b</option>
            <option value="c">option c</option>
          </select>
          <div class="error">This is a error block</div>
        </div>
        <div class="field is-required is-disabled">
          <label for="some">Disabled Select:</label>
          <select>
            <option value="a">option a</option>
            <option value="b">option b</option>
            <option value="c">option c</option>
          </select>
        </div>
      </fieldset>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<fieldset>
  <div class="field is-required">
    <label for="some">Primary Select:</label>
    <select>
      <option value="a">option a</option>
      <option value="b" disabled>option b</option>
      <option value="c">option c</option>
    </select>
    <div class="help">This is a help block</div>
  </div>
  <div class="field is-required is-failed">
    <label for="some">Invalid Select:</label>
    <select class="is-shade">
      <option value="a">option a</option>
      <option value="b">option b</option>
      <option value="c">option c</option>
    </select>
    <div class="error">This is a error block</div>
  </div>
  <div class="field is-required is-disabled">
    <label for="some">Disabled Select:</label>
    <select>
      <option value="a">option a</option>
      <option value="b">option b</option>
      <option value="c">option c</option>
    </select>
  </div>
</fieldset>
```

:::

## Usage

The `use-select` mixin emits the *select*{u} styles along with its *modifiers*.

::: signature

```scss
@mixin use-select($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-select(("primary", "error"));
```

:::

::: mod
This module is registered as `form-select` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `select`{h} element accepts the following *child*{u} element:

- `<option>`{m}: Represents an individual option within a select dropdown. Supports styling for selected, disabled, and hover states.

## Modifiers

The `select`{h} element supports the following *modifier*{u} classes:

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
| `gap`{a} | `micro`{d} | Gap between contents in an option |
| `radius`{a} | `normal`{d} | Select control border radius |
| `text`{a} | `strong-weight`{d} | Selected option font weight |
| `input`{a} | `height`{d} | Select control height |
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
| `input`{a} | `base`{a} | `accent`{d} | Focused and open select background and border color |
| `input`{a} | `base`{a} | `accent-text`{d} | Selected option text and checkmark color |
| `input`{a} | `base`{a} | `accent-foreground`{d} | Focused text and picker icon color |
| `input`{a} | `base`{a} | `background`{d} | Select background color |
| `input`{a} | `base`{a} | `border`{d} | Select border color |
| `input`{a} | `base`{a} | `placeholder`{d} | Placeholder and picker icon color |
| `input`{a} | `base`{a} | `hover-background`{d} | Hovered option background color |
| `input`{a} | `base`{a} | `disabled-border`{d} | Disabled option border color |
| `input`{a} | `base`{a} | `disabled-foreground`{d} | Disabled option text color |
| `input`{a} | `base`{a} | `disabled-background`{d} | Disabled option background color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `$palette`{i} | `accent`{d} | Focus background and border color |
| `input`{a} | `$palette`{i} | `accent-text`{d} | Selected option text and checkmark color |
| `input`{a} | `$palette`{i} | `accent-foreground`{d} | Focus text and picker icon color |

::::::
