# Developer Notes & Observations

## Personal Observations

- **Behavioral Differences**: `forEach` is great for logging but usually leads to more boilerplate when you actually need a new array. `map` is much cleaner for transformations.
- **Reducers**: `reduce` is incredibly powerful but can be hard to read if the accumulator logic gets complex. I noticed I often prefer a filter/map chain for readability.

## Unexpected Behaviors & Fixes

1.  **Hoisting Trap**: I initially tried to call an arrow function before its definition thinking it would behave like a function declaration. **Result**: `ReferenceError: Cannot access 'arrowFunc' before initialization`. 
    - *Fix*: Moved the call after the definition.
2.  **Spread Operator (Shallow Copy)**: I was surprised that modifying a nested object property inside a spread-copied object also modified the original.
    - *Observation*: Spread only creates a new reference for the top-level keys. Nested objects are still shared references.
3.  **Temporal Dead Zone**: I expected `let` variables to be `undefined` before declaration (like `var`).
    - *Reality*: JS doesn't let you even look at them until the declaration is hit. This is actually better for catching bugs early.

## Mistakes Made

- Forgot to initialize the accumulator in `reduce` during my first attempt at Task 1.2, which caused the first item to become the accumulator as an object, leading to `[object Object]8` string concatenation.
- Mixed up `rest` and `spread` syntax in my head for a second while writing the Final Project. Remember: `...` in parameters is REST, `...` in literals is SPREAD.
