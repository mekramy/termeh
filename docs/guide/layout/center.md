---
description: Center child elements with the Termeh center layout class.
---

# Center Module

**Center**{k} is a layout class that centers its direct children *horizontally* and *vertically* within a flex container.

::: demo

<!-- markdownlint-disable MD033 -->
<llm-exclude>
  <Preview>
    <div class="demo">
      <div class="center" style="height: 10rem">
        <img src="/assets/image.png" alt="" class="is-massive is-circular" />
      </div>
    </div>
  </Preview>
</llm-exclude>
<!-- markdownlint-enable MD033 -->

```html
<div class="center" style="height: 10rem">
  <img src="/assets/dog.png" class="is-massive is-circular" />
</div>
```

:::

## Usage

The `use-center()` mixin emits the `.center`{c} class.

```scss
@mixin use-center() {}
```

```scss
@include termeh.use-center();
```

::: mod
This module is registered as `center` in the Termeh *module system* and requires the `reset` module *to be included first*.
:::
