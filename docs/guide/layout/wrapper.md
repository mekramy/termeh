---
description: Wrap children into rows with gaps and justification using the Termeh wrapper layout.
---

# Wrapper Module

**Wrapper**{k} is a layout class that arranges children in a row and wraps them onto new rows when space runs out, with options for *horizontal justification* and *gaps* modifier classes.

::: demo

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

## Usage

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

## Children

You can add these *classes* to the *direct children*{u} of the *wrapper*:

- `filler`{m}: Expands to fill the remaining space in the row.

## Modifiers

The `.wrapper`{c} element supports these modifier classes:

- `is-gapless`{m}: Removes the spacing between children.

:::::: block Justification Modifiers

For each available `justify-content` option, the following modifier class is generated for `.wrapper`{c}:

- `is-{$name}-justified`{m}: Sets the horizontal justification of children.

::: alert
Available options: `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

::::::

:::::: block Gap Modifiers

For each gap passed to the `$gaps`{v} parameter, the following modifier class is generated for `.wrapper`{c}:

- `is-{$gap}-gap`{m}: Sets the gap between wrapper children to the specified value.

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
| `gap`{a} | `micro`{d} | Default space between items |

::::::
