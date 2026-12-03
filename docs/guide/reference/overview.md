---
description: API reference for Termeh core building blocks, including schemes and module registry.
---

# Overview

Termeh provides the *core building blocks*{u} that every style and component relies on: a **scheme system**{i} for *theming* and a **module registry**{i}.

**Schemes**{i} export the same set of **CSS variables**{k} for the *default theme*{u} or for any *named theme*{u}, such as `dark`{d}. Modules read their values through getters that return `var(--...)`{-} references and register the matching variables automatically.

**Modules**{i} ensure each piece of CSS is emitted **only once**{k} and that its *dependencies are included first*{u}.

## Variables

Writes the **CSS variables**{k} of a scheme as *custom properties*{u} in the current selector. Without a scheme, it outputs the *default scheme*{u}.

Call `variables()` once, *after all Termeh modules are included*, so every registered value is written.

::: signature

```scss
@mixin variables($scheme: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$scheme`{v} | *string*{t}, *null*{t} | The scheme name. Defaults to `null`{d} for the default scheme |

```scss
@include termeh.use-button();
@include termeh.use-card();

:root {
  @include termeh.variables();
}

[data-scheme="dark"] {
  @include termeh.variables("dark");
}
```

:::

::: error
Throw error if `$scheme` is not a *string*{t} or *null*{t}, or is *not a defined scheme*.
:::

## Define Module

Registers a CSS-producing module and emits its content *once*{u} at the **root level**{i}. A duplicate registration *warns and outputs nothing*, and *missing requirements*{u} stop the compilation.

::: signature

```scss
@mixin define-module($module, $requirements...) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$module`{v} | *string*{t} | The unique name for the module |
| `$requirements`{v} | *...string*{t} | Names of modules that must be registered first |

```scss
@include termeh.define-module("element") {
  .element{
    display: flex;
  }
}

@include termeh.define-module("button", "element") {
  .button {
    @extend .element;
    border-width: 1px;
  }
}
```

:::

::: error
Throw error if `$module` is not a *string*{t} or any of the *required modules is not registered*.
:::
