---
description: Wrap content with padding taken from registered gaps using the Termeh padder layout.
---

# Padder Module

> __Gaps__{data-type="gaps" title="This module supports gap modifiers"}

Termeh provides a __padder layout__, a block container that applies uniform padding from the registered gaps. Use it to wrap content and switch the padding size with a modifier class.

## Use Padder

The `use-padder` mixin emits the *__padder class__* and a *padding modifier class* for each selected gap.

::: signature

```scss
@mixin use-padder($gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps` | *list\<string\>*, *"all"*, *null* | Gap names to generate modifier classes for |

```scss
@include termeh.use-padder(("small", "large"));
```

:::

::: tip
This module is registered as `padder` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview height="8rem">
  <div class="demo">
    <div class="padder is-small is-highlighted">
      <div class="placeholder">Small padding</div>
    </div>
    <div class="padder is-large is-highlighted" style="margin-top: .5rem">
      <div class="placeholder">Large padding</div>
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="padder is-small">
  <div>Small padding</div>
</div>
<div class="padder is-large">
  <div>Large padding</div>
</div>
```

:::

## Gaps

The `$gaps` parameter generates an `is-{gap}` modifier class for each selected gap, which sets the padding of the `.padder` element to that gap value.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::
