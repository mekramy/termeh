---
description: Wrap form controls with labels, help text, required indicators, and error messages in a Termeh project.
---

# Field Module

**Field**{k} provides a wrapper for form controls with *labels*, *help text*, *required indicators*, *error messages*, and *disabled state*, along with *color* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="9rem">
    <div class="demo">
      <div class="field is-required">
        <label>Username</label>
        <div class="input">
          <input type="text" placeholder="Enter your username" />
        </div>
        <p class="help">This field is required</p>
      </div>
      <div class="field is-shade is-failed">
        <label>Username</label>
        <div class="input">
          <input
            type="text"
            placeholder="Enter your username"
            value="john@doe.com"
          />
        </div>
        <p class="error">Username is not available</p>
      </div>
      <div class="field is-required is-disabled">
        <label>Username</label>
        <div class="input">
          <input type="text" placeholder="Enter your username" />
        </div>
        <p class="help">This field is disabled</p>
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="field is-required">
  <label>Username</label>
  <div class="input">
    <input
      type="text"
      placeholder="Enter your username"
      value="john@doe.com"
    />
  </div>
  <p class="help">This field is required</p>
</div>
<div class="field is-shade is-failed">
  <label>Username</label>
  <div class="input">
    <input type="text" placeholder="Enter your username" />
  </div>
  <p class="error">Username is not available</p>
</div>
<div class="field is-required is-disabled">
  <label>Username</label>
  <div class="input">
    <input type="text" placeholder="Enter your username" />
  </div>
  <p class="help">This field is disabled</p>
</div>
```

:::

## Usage

The `use-field` mixin emits the `.field`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-field($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *list\<string\>*{t}, *"all"*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-field(("primary", "success"));
```

:::

::: mod
This module is registered as `form-field` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `.field`{c} class accepts the following *child*{u} element:

- `<label>`{m}: The field label.
- `.help`{m}: The help text element.
- `.error`{m}: The error text element. It is hidden until the field is invalid.

::: tip
When `<label>` is not a direct child, add the `.field-label` class to the label.
:::

## Modifiers

The `.field`{c} class supports the following *modifier*{u} classes:

- `is-required`{m}: Adds a `*`{-} indicator after the label.
- `is-marginless`{m}: Removes the bottom margin of the field.
- `is-failed`{m}: Applies the invalid style and show `.error`{c} elements, *Also applied when the element or any ancestor matches `:invalid`{-} or `.is-invalid`{-}*.
- `is-disabled`{m}: Applies the disabled style and locks interaction. *Also applied when the element or any ancestor matches `:disabled`{-} or `.is-disabled`{-}*.

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Sets the required indicator color and the text selection colors.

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
| `gap`{a} | `micro`{d} | Spacing between field contents |
| `gap`{a} | `macro`{d} | Bottom margin after each field |
| `text`{a} | `strong-weight`{d} | Required indicator weight |
| `input`{a} | `disabled-opacity`{d} | Disabled content opacity |

> This module depends on these `variant()`:

| Palette | Variant | Usage |
| -- | -- | -- |
| `error`{a} | `text`{d} | Validation error text color |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `base`{a} | `meta`{d} | Help text color |
| `input`{a} | `base`{a} | `accent-text`{d} | Required indicator color |
| `input`{a} | `base`{a} | `disabled-foreground`{d} | Disabled text color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `$palette`{i} | `accent-text`{d} | Required indicator color |

::::::
