---
description: Group action buttons in a responsive action bar with secondary, loading, rounded, icon, and color styles in a Termeh project.
---

# Action Module

**Action**{k} provides a responsive action bar for grouped controls with *secondary*, *loading*, *rounded*, *icon*, and *disabled* styles, along with *color modifier* classes.

::: warn
Always wrap `.action` elements in an `.actions` container.
:::

::: tip
Actions automatically inherit their color from the parent element.
:::

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview height="3rem">
    <div class="demo">
      <div class="actions">
        <button class="action">Default</button>
        <button class="action is-secondary">Secondary</button>
        <button class="action is-loading">Loading</button>
        <button class="action is-disabled">Disabled</button>
      </div>
    </div>
    <div class="demo is-maroon">
      <div class="actions">
        <button class="action">Inherited Maroon</button>
        <button class="action is-secondary">Secondary</button>
        <button class="action is-loading is-cta is-secondary">Loading</button>
        <button class="action is-rounded is-secondary is-disabled">Rounded</button>
      </div>
    </div>
    <div class="demo">
      <div class="actions is-indigo">
        <button class="action">Indigo</button>
        <button class="action is-loading">Loading</button>
        <button class="action is-rounded">Rounded</button>
        <button class="action is-rounded is-disabled">Disabled</button>
      </div>
    </div>
    <div class="demo">
      <div class="actions">
        <button class="action is-icon is-secondary">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
        </button>
        <button class="action is-icon is-rounded">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
        </button>
        <button class="action is-icon is-rounded is-secondary is-loading">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
        </button>
        <button class="action is-iconic is-secondary">
          <span class="icon">
            <!--@include: ../icon.svg-->
          </span>
          <span>Iconic</span>
        </button>
        <button class="action is-iconic is-loading">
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
<div class="actions">
  <button class="action">Default</button>
  <button class="action is-secondary">Secondary</button>
  <button class="action is-loading">Loading</button>
  <button class="action is-disabled">Disabled</button>
</div>

<div class="is-maroon">
  <div class="actions">
    <button class="action">Inherited Maroon</button>
    <button class="action is-secondary">Secondary</button>
    <button class="action is-rounded">Rounded</button>
  </div>
</div>

<div class="actions is-indigo">
  <button class="action">Indigo</button>
  <div class="filler"></div>
  <button class="action is-icon is-rounded">
    <span class="icon">...</span>
  </button>
</div>
```

:::

## Usage

The `use-action` mixin emits the `.action`{c} class along with its *modifiers*.

::: signature

```scss
@mixin use-action($colors: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$colors`{v} | *[string]*{t}, *all*{t}, *null*{t} | Colors to include in color modifier classes |

```scss
@include termeh.use-action(("primary", "indigo", "maroon"));
```

:::

::: mod
This module is registered as `action` in the Termeh *module system* and requires the `reset` and `element` modules to be included first.
:::

## Children

The `.action`{c} class inherits from [Element](/guide/component/element) and supports all of its child elements.

## Modifiers

The `.action`{c} class supports the following *modifier*{u} classes:

- `is-cta`{m}: Lets the action grow to fill the remaining space in `.actions`{a} container.
- `is-icon`{m}: Makes the action a fixed square for a single icon.
- `is-secondary`{m}: Uses a transparent background and the secondary text color.
- `is-loading`{m}: Locks the action and replaces its text with a loader. With `is-iconic`{-}, the loader replaces the icon.
- `is-rounded`{m}: Applies the rounded border radius, or a circular one with `is-icon`{-}.
- `is-disabled`{m}: Applies the disabled style. *Also applied when the element or any ancestor matches `:disabled`{-} or `.is-disabled`{-}*.

Any `child`{h} element inside `.actions`{a} container supports the following *modifier*{u} class:

- `filler`{m}: Makes the element grow to fill the remaining space within the `.actions`{-} container.

The `.actions`{c} container or any parent element of `.action`{a} class supports the following *modifier*{u} classes:

:::::: block Color Modifiers

Each color passed to `$colors`{v} emits a modifier class:

- `is-{$color}`{m}: Applies the color. *Add it to the `.actions`{a} container or any parent element*{u}.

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
| `radius`{a} | `normal`{d} | Corner radius of actions |
| `radius`{a} | `circle`{d} | Corner radius of rounded icon actions |
| `radius`{a} | `rounded`{d} | Corner radius of rounded actions |
| `decorator`{a} | `thickness`{d} | Focus outline thickness and base for gap and padding |
| `component`{a} | `height`{d} | Action height |
| `component`{a} | `meta-size`{d} | Action text size |
| `component`{a} | `meta-weight`{d} | Action text weight |
| `component`{a} | `action-opacity`{d} | Action background opacity |
| `component`{a} | `outline-opacity`{d} | Focus outline opacity |
| `component`{a} | `disabled-opacity`{d} | Opacity when disabled |

> This module depends on these `variant-for()`:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `base`{a} | `simple-accent`{d} | Focus outline color of secondary actions |
| `component`{a} | `base`{a} | `simple-text`{d} | Text and loader color of secondary actions |
| `component`{a} | `base`{a} | `simple-hover`{d} | Hover background of secondary actions |
| `component`{a} | `base`{a} | `accent`{d} | Focus outline color |
| `component`{a} | `base`{a} | `accent-foreground`{d} | Text and loader color |
| `component`{a} | `base`{a} | `accent-background`{d} | Background color |
| `component`{a} | `base`{a} | `accent-hover`{d} | Hover background color |
| `component`{a} | `base`{a} | `disabled-foreground`{d} | Text color when disabled |
| `component`{a} | `base`{a} | `disabled-background`{d} | Background color when disabled |

> Each *color modifier*{u} class uses the following Termeh `variant-for()`, where `$palette`{i} is the color name:

| Component | Palette | Variant | Usage |
| -- | -- | -- | -- |
| `component`{a} | `$palette`{i} | `accent`{d} | Focus outline color |
| `component`{a} | `$palette`{i} | `accent-foreground`{d} | Text and loader color |
| `component`{a} | `$palette`{i} | `accent-background`{d} | Background color |
| `component`{a} | `$palette`{i} | `accent-hover`{d} | Hover background color |

::::::
