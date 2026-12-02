---
description: Center child elements with the Termeh center layout class.
---

# Center Module

__Center__{k} is a layout class that centers its direct children *horizontally* and *vertically* within a flex container.

## Use Center

The `use-center()` mixin emits the *center class*{u}.

```scss
@mixin use-center() {}
```

```scss
@include termeh.use-center();
```

::: mod
This module is registered as `center` in the Termeh *module system* and requires the `reset` module *to be included first*.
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
