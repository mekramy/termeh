---
description: Wrap children into rows with gaps and justification using the Termeh wrapper layout.
---

# Wrapper Module

__Wrapper__{k} is a layout class that arranges children in a row and wraps them onto new rows when space runs out, with options for *horizontal justification* and *gaps* modifier classes.

## Use Wrapper

The `use-wrapper` mixin emits the *wrapper class*{u} along with *gap* and *justification modifier classes*.

::: signature

```scss
@mixin use-wrapper($gaps: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$gaps`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Gaps to include in modifier classes |

```scss
@include termeh.use-wrapper(("small", "medium"));
```

:::

::: mod
This module is registered as `wrapper` in the Termeh *module system* and requires the `reset` module *to be included first*.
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

Add these modifier classes to the `.wrapper` element:

- `is-gapless`{m}: Removes the spacing between children.
- `is-{name}-justified`{m}: Sets the horizontal distribution of children.

::: alert
Available justifications are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

## Gaps

For each gap selected in `$gaps`{v}, an `is-{gap}-gap`{m} *modifier class* is generated to set the spacing between children.

::: info
See [Default Gaps](/guide/config/gaps) to learn about the gaps Termeh registers by default.
:::

## Children

### Filler

Add `.filler` to a child to make it fill the remaining space in its row.

## Customization

Customize this module by *overriding* the values below.

:::::: dependencies

This module depends on these `var()`:

| Component | Property | Usage |
| -- | -- | -- |
| `gap`{a} | `micro`{d} | Default space between items |

::::::
