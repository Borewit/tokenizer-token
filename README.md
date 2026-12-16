[![npm version](https://badge.fury.io/js/%40tokenizer%2Ftoken.svg)](https://www.npmjs.com/package/@tokenizer/token)
[![CI](https://github.com/Borewit/tokenizer-token/actions/workflows/ci.yml/badge.svg)](https://github.com/Borewit/tokenizer-token/actions/workflows/ci.yml)
[![npm downloads](http://img.shields.io/npm/dm/@tokenizer/token.svg)](https://npmcharts.com/compare/@tokenizer/token?interval=30)

# @tokenizer/token

TypeScript definition of an [strtok3](https://github.com/Borewit/strtok3) token.

## Installation

```shell
npm install --save-dev @tokenizer/token
```

## Usage

The package contains only type definitions.
Use them to define tokens which can be read with [strtok3](https://github.com/Borewit/strtok3), or written.

- `IGetToken<Value>` decodes a `Value` from a `Uint8Array` at an offset.
- `IToken<Value>` can also encode it, and returns the offset after the written bytes.

```ts
import type { IGetToken, IToken } from '@tokenizer/token';

// Read-only token: decodes an 8-bit unsigned integer
const UINT8: IGetToken<number> = {
  len: 1,
  get: (array, offset) => array[offset],
};

// Token which can also encode: a 16-bit unsigned big-endian integer
const UINT16_BE: IToken<number> = {
  len: 2,
  get: (array, offset) => (array[offset] << 8) | array[offset + 1],
  put: (array, offset, value) => {
    array[offset] = value >>> 8;
    array[offset + 1] = value & 0xff;
    return offset + 2;
  },
};
```

The optional second type parameter narrows the array type to a subclass of `Uint8Array`, such as the Node.js `Buffer`:

```ts
import type { IGetToken } from '@tokenizer/token';

const LATIN1_TAG: IGetToken<string, Buffer> = {
  len: 4,
  get: (buffer, offset) => buffer.toString('latin1', offset, offset + 4),
};
```

For ready-made tokens, such as integers, floats and strings, see [token-types](https://github.com/Borewit/token-types).

## Licence

This project is licensed under the [MIT License](LICENSE.txt). Feel free to use, modify, and distribute as needed.
