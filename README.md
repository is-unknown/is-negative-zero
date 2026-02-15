# is-negative-zero
check if value is -0. === will lie to you
```bash
npm install @is-(unknown)/is-negative-zero
```

## use
```js
const negativeZero = require("@is-(unknown)/is-negative-zero")

console.log(negativeZero(-0)) // true
console.log(negativeZero(0)) // false
```