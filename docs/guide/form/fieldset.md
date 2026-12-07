---
description: Style fieldset and legend elements with a padded border and disabled state in a Termeh project.
---

# Fieldset Module

**Fieldset**{k} applies consistent styling to HTML fieldset and legend elements, with *padding*, *border radius*, and *disabled state* options for grouping related form controls.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="6rem">
    <div class="demo">
      <fieldset>
        <legend>Example Fieldset</legend>
        <div class="field is-required">
          <label>Username</label>
          <div class="input">
            <input type="text" placeholder="Enter your name" />
          </div>
        </div>
      </fieldset>
      <fieldset class="is-disabled">
        <legend>Disabled Fieldset</legend>
        <div class="field is-required">
          <label>Username</label>
          <div class="input">
            <input type="text" placeholder="Enter your name" />
          </div>
        </div>
      </fieldset>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<fieldset>
  <legend>Example Fieldset</legend>
  <div class="field is-required">
    <label>Username</label>
    <div class="input">
      <input type="text" placeholder="Enter your name" />
    </div>
  </div>
</fieldset>
<fieldset class="is-disabled">
  <legend>Disabled Fieldset</legend>
  <div class="field is-required">
    <label>Username</label>
    <div class="input">
      <input type="text" placeholder="Enter your name" />
    </div>
  </div>
</fieldset>
```

:::

## Usage

The `use-fieldset` mixin emits the *fieldset*{u} styles along with its *modifiers*.

::: signature

```scss
@mixin use-fieldset() {}
```

```scss
@include termeh.use-fieldset();
```

:::

::: mod
This module is registered as `form-fieldset` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `fieldset`{h} element accepts the following *child*{u} element:

- `<legend>`{e}: Represents the caption for the fieldset.

## Modifiers

The `fieldset`{h} element supports the following *modifier*{u} classes:

- `is-marginless`{m}: Removes the bottom margin of the fieldset.
- `is-disabled`{m}: Applies the disabled style and locks interaction. *Also applied when the element or any ancestor matches `:disabled`{-} or `.is-disabled`{-}*.

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `macro`{d} | Bottom margin |
| `padding`{a} | `container`{d} | Fieldset padding |
| `radius`{a} | `normal`{d} | Fieldset border radius |
| `input`{a} | `legend-size`{d} | Legend font size |
| `input`{a} | `legend-weight`{d} | Legend font weight |
| `input`{a} | `disabled-opacity`{d} | Disabled content opacity |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `base`{a} | `border`{d} | Fieldset border color |

::::::
