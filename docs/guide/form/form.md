---
description: Style form elements with consistent spacing and a loading overlay with a spinner in a Termeh project.
---

# Form Module

**Form**{k} applies consistent styling to HTML form element with *loading* state.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="8rem">
    <div class="demo">
      <form>
        <fieldset>
          <legend>Example Fieldset</legend>
          <div class="field is-required">
            <label>Username</label>
            <div class="input">
              <input type="text" placeholder="Enter your name" />
            </div>
          </div>
        </fieldset>
      </form>
      <form class="is-primary is-loading">
        <fieldset>
          <legend>Example Fieldset</legend>
          <div class="field is-required">
            <label>Username</label>
            <div class="input">
              <input type="text" placeholder="Enter your name" />
            </div>
          </div>
        </fieldset>
      </form>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<form>
  <fieldset>
    <legend>Example Fieldset</legend>
    <div class="field is-required">
      <label>Username</label>
      <div class="input">
        <input type="text" placeholder="Enter your name" />
      </div>
    </div>
  </fieldset>
</form>
<form class="is-primary is-loading">
  <fieldset>
    <legend>Example Fieldset</legend>
    <div class="field is-required">
      <label>Username</label>
      <div class="input">
        <input type="text" placeholder="Enter your name" />
      </div>
    </div>
  </fieldset>
</form>
```

:::

## Usage

The `use-form` mixin emits the *form*{u} styles along with its *modifiers*.

::: signature

```scss
@mixin use-form($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *[string]*{t}, *all*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-form();
```

:::

::: mod
This module is registered as `form` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Modifiers

The `form`{h} element supports the following *modifier*{u} classes:

- `is-loading`{m}: Shows a loading overlay with a spinner over the form.
- `is-marginless`{m}: Removes the bottom margin of the form.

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
| `gap`{a} | `macro`{d} | Bottom margin |
| `decorator`{a} | `thickness`{d} | Loading spinner stroke width |
| `decorator`{a} | `spinner`{d} | Loading spinner diameter |
| `box`{a} | `overlay-opacity`{d} | Loading overlay opacity |
| ++ **Defaults To:** `var("overlay", "opacity")`{scss} | | |
| `box`{a} | `overlay-filter`{d} | Loading overlay filter |
| ++ **Defaults To:** `var("overlay", "filter")`{scss} | | |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `box`{a} | `base`{a} | `overlay-accent`{d} | Loading spinner color |
| `box`{a} | `base`{a} | `overlay-background`{d} | Loading overlay background color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `box`{a} | `$palette`{i} | `overlay-accent`{d} | Loading spinner color |

::::::
