---
description: Limit content width per breakpoint and add padding with the Termeh container layout.
---

# Container Module

> __Gaps__{data-type="gaps" title="This module supports gap modifiers"}

Termeh provides a __container layout__ that limits content width at the *desktop*, *widescreen*, and *ultrawide* breakpoints and centers it on the page. Use it to wrap page content with a default padding, a bottom margin, and optional padding modifier classes for gaps.

## Use Container

The `use-container` mixin emits the *__container class__* and *padding modifier classes* for gaps.

::: signature

```scss
@mixin use-container($gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps` | *list\<string\>*, *"all"*, *null* | Gap names to generate modifier classes for |

```scss
@include termeh.use-container(("small", "large"));
```

:::

::: tip
This module is registered as `container` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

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

## Modifiers

Add these modifier classes to the `.container` element.

- `is-fullwidth`: Removes the maximum width limit.
- `is-marginless`: Omits the container's bottom margin.
- `is-paddingless`: Omits the container's padding.

## Gaps

The `$gaps` parameter generates an `is-{gap}-padded` modifier class for each selected gap, which sets the container padding to that gap value.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- Container module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap` | `macro` | Bottom margin |
| `padding` | `container` | Default container padding |
| `container` | `desktop` | Maximum width on desktop |
| `container` | `widescreen` | Maximum width on widescreen |
| `container` | `ultrawide` | Maximum width on ultrawide |

::::::
