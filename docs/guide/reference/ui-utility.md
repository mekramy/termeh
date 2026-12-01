---
outline: deep
description: API reference for Termeh UI utilities, including flex alignment, text alignment, and font weight values.
---

# UI Utilities

Termeh provides named __UI utility values__{k} for building consistent *flex layouts*{u} and *typography*{u}.

Each collection is returned as a __name-to-value map__, so you can loop over it to generate *utility classes*{u} or *modifiers*{u}.need.

## Flex Aligns

Returns the available __align-items__{k} values for flex layouts, *optionally filtered by name*.

::: alert
Available values are `stretch`, `start`, `end`, `center`, and `baseline`.
:::

::: signature

```scss
@function flex-aligns($includes: null, $excludes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$includes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Alignment names to include |
| `$excludes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Alignment names to exclude |

```scss
.my-flex {
  @each $name, $align in termeh.flex-aligns($excludes: ("stretch")) {
    .is-#{$name}-aligned {
      align-items: $align;
    }
  }
}
```

:::

::: error
Throw error if `$includes` or `$excludes` is not *null*{t}, *all*{t}, or a *list*{t}.
:::

## Flex Justifies

Returns the available __justify-content__{k} values for flex layouts, *optionally filtered by name*.

::: alert
Available values are `start`, `end`, `center`, `space-between`, `space-around`, and `space-evenly`.
:::

::: signature

```scss
@function flex-justifies($includes: null, $excludes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$includes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Justification names to include |
| `$excludes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Justification names to exclude |

```scss
.my-flex {
  $inc: ("center", "space-between");
  @each $name, $justify in termeh.flex-justifies($includes: $inc) {
    .is-#{$name}-justified {
      justify-content: $justify;
    }
  }
}
```

:::

::: error
Throw error if `$includes` or `$excludes` is not *null*{t}, *all*{t}, or a *list*{t}.
:::

## Text Aligns

Returns the available __text alignment__{k} values, *optionally filtered by name*.

::: alert
Available values are `start`, `end`, `center`, and `justify`.
:::

::: signature

```scss
@function text-aligns($includes: null, $excludes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$includes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Alignment names to include |
| `$excludes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Alignment names to exclude |

```scss
p {
  @each $name, $align in termeh.text-aligns() {
    .is-#{$name}-align {
      text-align: $align;
    }
  }
}
```

:::

::: error
Throw error if `$includes` or `$excludes` is not *null*{t}, *all*{t}, or a *list*{t}.
:::

## Weights

Returns a map of __font weight__{k} names and their values, *optionally filtered by name*.

::: alert
Available values are `lighter`, `light`, `normal`, `medium`, `semibold`, `bold`, and `bolder`.
:::

::: signature

```scss
@function weights($includes: null, $excludes: null) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$includes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Weight names to include |
| `$excludes`{v} | *list\<string\>*{t}, *all*{t}, *null*{t} | Weight names to exclude |

```scss
span {
  @each $name, $weight in termeh.weights() {
    .is-#{$name} {
      font-weight: $weight;
    }
  }
}
```

:::

::: error
Throw error if `$includes` or `$excludes` is not *null*{t}, *all*{t}, or a *list*{t}.
:::

:::::: appendix

## Appendix

For __special use cases__, the following function provides direct access to a *single font weight*.

### Weight

Returns the *font weight*{u} of a *defined weight name*.

::: alert
Available values are `lighter`, `light`, `normal`, `medium`, `semibold`, `bold`, and `bolder`.
:::

```scss
@function weight($name) {}
```

| Parameter | Type | Description |
| -- | -- | -- |
| `$name`{v} | *string*{t} | The name of a defined weight |

::: error
Throw error if `$name` is not a *string*{t} or *is not a defined weight*.
:::

::::::
