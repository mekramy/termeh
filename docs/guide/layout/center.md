---
description: Center child elements with the Termeh center layout class.
---

# Center Module

Termeh provides a __center layout__ that centers its direct children inside a flex container. It sets `display: flex` on the container and centers each direct child with `margin: auto`, so you can center content horizontally and vertically without writing custom CSS.

## Use Center

The `use-center` mixin emits the *__center class__*.

```scss
@mixin use-center() {}
```

```scss
@include termeh.use-center();
```

::: tip
This module is registered as `center` in the Termeh module system. It requires the `reset` module to be included first.
:::

::: block Demo

<!-- markdownlint-disable MD033 -->
<Preview>
  <div class="demo">
    <div class="center" style="height: 10rem">
      <img src="/assets/image.png" alt="" class="is-massive is-circular" />
    </div>
  </div>
</Preview>
<!-- markdownlint-enable MD033 -->

```html
<div class="center" style="height: 10rem">
  <img src="/assets/dog.png" class="is-massive is-circular" />
</div>
```

:::
