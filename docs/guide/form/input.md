---
description: Style input wrappers with prefix and suffix content, gap and color modifier classes, and focus, invalid, and disabled states in a Termeh project.
---

# Input Module

**Input**{k} provides a styled wrapper for text inputs with *prefix and suffix content*, *gaps*, and *colors*, along with modifier classes for focus, invalid, and disabled states.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <fieldset>
        <div class="field is-required">
          <label for="some">Primary Input:</label>
          <div class="input">
            <span>A</span>
            <div class="gutter"></div>
            <input type="text" />
            <div class="divider"></div>
            <span class="icon"><!--@include: ../icon.svg--></span>
          </div>
          <div class="help">This is a help block</div>
        </div>
        <div class="field is-required is-failed">
          <label for="some">Invalid Input:</label>
          <div class="input is-shade">
            <span>A</span>
            <div class="gutter"></div>
            <input type="text" />
            <div class="divider"></div>
            <span>B</span>
          </div>
          <div class="error">This is a error block</div>
        </div>
        <div class="field is-required is-disabled">
          <label for="some">Disabled Input:</label>
          <div class="input">
            <span>A</span>
            <div class="gutter"></div>
            <input type="text" />
            <div class="divider"></div>
            <span>B</span>
          </div>
        </div>
      </fieldset>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<fieldset>
  <div class="field is-required">
    <label for="some">Primary Input:</label>
    <div class="input">
      <span>A</span>
      <div class="gutter"></div>
      <input type="text" />
      <div class="divider"></div>
      <span class="icon">...</span>
    </div>
    <div class="help">This is a help block</div>
  </div>
  <div class="field is-required is-failed">
    <label for="some">Invalid Input:</label>
    <div class="input is-shade">
      <span>A</span>
      <div class="gutter"></div>
      <input type="text" />
      <div class="divider"></div>
      <span>B</span>
    </div>
    <div class="error">This is a error block</div>
  </div>
  <div class="field is-required is-disabled">
    <label for="some">Disabled Input:</label>
    <div class="input">
      <span>A</span>
      <div class="gutter"></div>
      <input type="text" />
      <div class="divider"></div>
      <span>B</span>
    </div>
  </div>
</fieldset>
```

:::

## Usage

The `use-input` mixin emits the `.input`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-input($gaps: null, $colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps`{v} | *[string]*{t}, *all*{t}, *null*{t} | Gaps to include in gap modifier classes |
| `$colors`{v} | *[string]*{t}, *all*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-input(("small", "medium"), ("primary", "error"));
```

:::

::: mod
This module is registered as `form-input` in the Termeh *module system* and requires the `reset` module to be included first.
:::

## Children

The `.input`{c} class accepts the following *child*{u} elements:

- `<input>`{e}: The primary input element inside the wrapper.
- `.divider`{e}: The vertical line element between the wrapper contents.
- `.gutter`{e}: The empty space element between the wrapper contents.
- Any other direct child element, such as *text* or an *icon*, is vertically centered with its line height reset.

## Modifiers

The `.input`{c} class supports the following *modifier*{u} classes:

- `is-failed`{m}: Applies the invalid style with a shake animation. *Also applied when the element or any ancestor matches `:invalid`{-} or `.is-invalid`{-}*.
- `is-disabled`{m}: Applies the disabled style and locks interaction. *Also applied when the element or any ancestor matches `:disabled`{-} or `.is-disabled`{-}*.

:::::: block Gap Modifiers

Each gap passed to `$gaps`{v} emits a modifier class:

- `is-{$gap}-gap`{m}: Sets the width of the `.gutter`{a} children and the horizontal margin of the `.divider`{a} children.

::: see
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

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
| `radius`{a} | `normal`{d} | Input wrapper border radius |
| `input`{a} | `height`{d} | Input wrapper height |
| `input`{a} | `placeholder-size`{d} | Placeholder font size |
| `input`{a} | `placeholder-weight`{d} | Placeholder font weight |
| `input`{a} | `disabled-opacity`{d} | Disabled opacity |

> This module depends on these `color()`:

| Palette | Usage |
| -- | -- |
| `error`{d} | Invalid-state border color |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `base`{a} | `accent`{d} | Focused border color |
| `input`{a} | `base`{a} | `background`{d} | Input wrapper background color |
| `input`{a} | `base`{a} | `border`{d} | Input wrapper border color |
| `input`{a} | `base`{a} | `placeholder`{d} | Placeholder text color |
| `input`{a} | `base`{a} | `disabled-border`{d} | Disabled border color |
| `input`{a} | `base`{a} | `disabled-foreground`{d} | Disabled text color |
| `input`{a} | `base`{a} | `disabled-background`{d} | Disabled background color |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `input`{a} | `$palette`{i} | `accent`{d} | Focus border color |

::::::
