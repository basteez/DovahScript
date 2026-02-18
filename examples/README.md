# DovahScript Test Examples

Test cases for the DovahScript → JavaScript transpiler, organized by complexity.

## Files

### 00-hello-world (.dov / .js)
**Complexity:** Minimal
**Tests:**
- Basic function declaration (`hah`)
- Function return (`ofan`)
- Function invocation

---

### 01-simple (.dov / .js)
**Complexity:** Simple
**Tests:**
- Variable declaration (`gron`)
- Function declaration (`hah`)
- Function return (`ofan`)
- Conditionals (`waan` / `voz`)
- Boolean values (`vahzah` / `nivzah`)
- String concatenation

**Keywords tested:** `hah`, `ofan`, `gron`, `waan`, `voz`, `vahzah`, `nivzah`

---

### 02-medium (.dov / .js)
**Complexity:** Medium
**Tests:**
- While loops (`kenlok waan`)
- Counting loops (`zuvir ... gon ... oblaan`)
- For-each loops (`kenlik ... voth`)
- Array literals
- Array properties (`.lingraan` → `.length`)
- Array mutation methods (`.dah` → `.push`)
- Array iteration methods:
  - `.jahfur()` → `.map()`
  - `.bozeim()` → `.filter()`
  - `.osos()` → `.some()`
- Arrow functions
- Array indexing

**Keywords tested:** `kenlok`, `zuvir`, `kenlik`, `gon`, `oblaan`, `voth`, `lingraan`, `dah`, `jahfur`, `bozeim`, `osos`

---

### 03-advanced (.dov / .js)
**Complexity:** Advanced
**Tests:**
- Class declaration (`vorul`)
- Constructor (Java-style - method with class name)
- Instance methods (`hah` in class)
- Static methods (`mulhaan`)
- Instance properties (`daar` → `this`)
- Class inheritance (`gesaak` → `extends`)
- Super constructor call (`zinul` → `super`)
- Object instantiation (`yun` → `new`)
- Async functions (`drem hah` → `async function`)
- Await expressions (`saraan` → `await`)
- Try-catch blocks (`unt` / `horvutah`)
- Throw errors (`fusk`)
- Error objects (`tozein` → `Error`)
- Array reduce (`.lahvraan()` → `.reduce()`)
- Multiple array methods chained

**Keywords tested:** `vorul`, `gesaak`, `daar`, `zinul`, `mulhaan`, `yun`, `drem`, `saraan`, `unt`, `horvutah`, `fusk`, `tozein`, `lahvraan`

---

## Usage

Each `.dov` file should transpile to produce equivalent behavior to its `.js` counterpart.

### Testing Strategy
1. Start with `00-hello-world.dov` - simplest transpilation
2. Progress to `01-simple.dov` - basic language features
3. Then `02-medium.dov` - loops and arrays
4. Finally `03-advanced.dov` - OOP and advanced features

### Transpiler Development Order
Build transpiler support incrementally:
1. **Phase 1:** Hello World (functions, return)
2. **Phase 2:** Simple (variables, conditionals)
3. **Phase 3:** Medium (loops, arrays)
4. **Phase 4:** Advanced (classes, async, errors)

---

## DovahScript → JavaScript Keyword Mapping

| DovahScript | JavaScript | Meaning |
|-------------|------------|---------|
| `hah` | `function` | teach/declare function |
| `ofan` | `return` | give/return |
| `gron` | `let` | bind variable |
| `waan` | `if` | if |
| `voz` | `else` | else |
| `vahzah` | `true` | true |
| `nivzah` | `false` | false |
| `kenlok` | `while` | loop |
| `zuvir` | `for` | repeat/count |
| `kenlik` | `for...of` | cycle/for-each |
| `voth` | `of` (in for-of) | with |
| `gon` | start value | begin |
| `oblaan` | end value | end |
| `vorul` | `class` | class |
| `gesaak` | `extends` | extend |
| `daar` | `this` | this |
| `zinul` | `super` | super |
| `mulhaan` | `static` | still/static |
| `yun` | `new` | new |
| `drem` | `async` | peace/be patient |
| `saraan` | `await` | await |
| `unt` | `try` | try |
| `horvutah` | `catch` | catch |
| `fusk` | `throw` | throw |
| `tozein` | `Error` | error |

### Array Methods

| DovahScript | JavaScript | Meaning |
|-------------|------------|---------|
| `.lingraan` | `.length` | length |
| `.dah()` | `.push()` | push (from FUS RO DAH!) |
| `.jahfur()` | `.map()` | transform |
| `.bozeim()` | `.filter()` | filter |
| `.lahvraan()` | `.reduce()` | reduce |
| `.osos()` | `.some()` | some |
| `.pah()` | `.every()` | all |
| `.siiv()` | `.find()` | find |
| `.lost()` | `.includes()` | has |
| `.kaap()` | `.pop()` | pop |
| `.vuld()` | `.shift()` | shift |
| `.vovuld()` | `.unshift()` | unshift |
