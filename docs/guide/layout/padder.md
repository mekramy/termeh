---
description: Wrap content with padding taken from registered gaps using the Termeh padder layout.
---

# Padder Module

**Padder**{k} is a block container layout that wraps content with uniform padding, with options for *gap* modifier classes.

::: demo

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

## Usage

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

## Modifiers

The `.padder`{c} element supports these modifier classes:

:::::: block Gap Modifiers

For each gap passed to the `$gaps`{v} parameter, the following modifier class is generated for `.padder`{c}:

- `is-{$gap}`{m}: Sets the padding of the `.padder`{-} element to the specified gap.

::: alert
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

::::::
