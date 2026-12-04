---
description: Limit content width per breakpoint and add padding with the Termeh container layout.
---

# Container Module

**Container**{k} is a layout class that limits content width at the *desktop*, *widescreen*, and *ultrawide* breakpoints and centers it on the page, with options for *padding* modifier classes.

::: demo

<!-- markdownlint-disable MD033 -->
<Preview height="4rem">
  <div class="demo">
    <div class="container is-highlighted">
      <div class="placeholder is-primary">Container content</div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="container">
  <div>Container content</div>
</div>
```

:::

## Usage

The `use-container` mixin emits the *container class*{u} and *padding modifier classes*.

::: signature

```scss
@mixin use-container($gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Gaps to include in modifier classes |

```scss
@include termeh.use-container(("small", "large"));
```

:::

::: mod
This module is registered as `container` in the Termeh *module system* and requires the `reset` module *to be included first*.
:::

## Modifiers

The `.container`{c} element supports these modifier classes:

- `is-fullwidth`{m}: Removes the maximum width.
- `is-marginless`{m}: Removes the bottom margin.
- `is-paddingless`{m}: Removes the padding.

:::::: block Gap Modifiers

For each gap passed to the `$gaps`{v} parameter, the following modifier class is generated for `.container`{c}:

- `is-{$gap}-padded`{m}: Sets the container's padding for the given gap.

::: alert
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::

## Customization

Customize this module by *overriding* the values below.

::: warn
Overriding *global configuration* values *affects*{u} every component that **relies on them**!
:::

:::::: block Dependencies

> This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `macro`{d} | Bottom margin |
| `padding`{a} | `container`{d} | Default container padding |
| `container`{a} | `desktop`{d} | Maximum width on desktop |
| `container`{a} | `widescreen`{d} | Maximum width on widescreen |
| `container`{a} | `ultrawide`{d} | Maximum width on ultrawide |

::::::
