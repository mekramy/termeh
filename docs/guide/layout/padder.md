---
description: Wrap content with padding taken from registered gaps using the Termeh padder layout.
---

# Padder Module

__Padder__{k} is a block container layout that wraps content with uniform padding, with options for *gap* modifier classes.

## Use Padder

The `use-padder` mixin emits the *padder class*{u} along with *padding modifier classes*.

::: signature

```scss
@mixin use-padder($gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Gaps to include in modifier classes |

```scss
@include termeh.use-padder(("small", "large"));
```

:::

::: mod
This module is registered as `padder` in the Termeh *module system* and requires the `reset` module *to be included first*.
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

For each gap selected in `$gaps`{v}, an `is-{gap}`{m} *modifier class* is generated to set the padding of the `.padder`{-} element.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::
