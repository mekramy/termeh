---
description: Wrap children into rows with gaps and justification using the Termeh wrapper layout.
---

# Wrapper Module

> __Gaps__{data-type="gaps" title="This module supports gap modifiers"}

Termeh provides a __wrapper layout__ that places children in a row and wraps them onto new rows when they run out of space. It supports a `.filler` child, gap modifier classes, and justification modifier classes.

## Use Wrapper

The `use-wrapper` mixin emits the *__wrapper class__* and its *gap* and *justification modifier classes*.

::: signature

```scss
@mixin use-wrapper($gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps` | *list\<string\>*, *"all"*, *null* | Gap names to generate modifier classes for |

```scss
@include termeh.use-wrapper(("small", "medium"));
```

:::

::: tip
This module is registered as `wrapper` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview height="4rem">
  <div class="demo">
    <div class="wrapper is-center-justified">
      <div class="placeholder is-shade is-3x">Child</div>
      <div class="placeholder is-shade">Child</div>
      <div class="placeholder is-primary is-4x">Long child</div>
      <div class="placeholder is-shade is-2x">Child</div>
      <div class="placeholder is-shade">Child</div>
      <div class="placeholder is-shade">Child</div>
      <div class="placeholder is-shade is-3x">Child</div>
      <div class="placeholder is-shade is-2x">Child</div>
      <div class="placeholder is-shade">Child</div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="wrapper is-center-justified">
  <div>Child</div>
  <div>Child</div>
  <div>Child</div>
  <div>Long child</div>
  <div>Child</div>
  <div>Child</div>
  <div>Child</div>
  <div>Child</div>
  <div>Child</div>
</div>
```

:::

## Modifiers

Add these modifier classes to the `.wrapper` element.

- `is-gapless`: Removes the spacing between children.
- `is-{name}-justified`: Sets the horizontal distribution of children.

::: alert
Available justifies are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Gaps

The `$gaps` parameter generates `is-{gap}-gap` modifier classes from the gap names registered in your Termeh configuration. Each class sets the spacing between children.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Children

### Filler

Add `.filler` to a child to make it grow and fill the remaining space in its row.

## Customization

This module uses the following values. To customize it, change these values in your project configuration.

:::::: block dependencies

- Wrapper module uses the following Termeh global `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap` | `micro` | Default space between items |

::::::
