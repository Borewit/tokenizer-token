import type { IGetToken, IToken } from '../index.js';

// A read-only token decodes a value at an offset.
const UINT8: IGetToken<number> = {
  len: 1,
  get: (array, offset) => array[offset],
};

// A token can also encode, returning the offset after the written bytes.
const UINT16_BE: IToken<number> = {
  len: 2,
  get: (array, offset) => (array[offset] << 8) | array[offset + 1],
  put: (array, offset, value) => {
    array[offset] = value >>> 8;
    array[offset + 1] = value & 0xff;
    return offset + 2;
  },
};

// The array type can be narrowed to a subclass of Uint8Array, such as Node.js Buffer.
class Bytes extends Uint8Array {
  readTag(offset: number): string {
    return String.fromCharCode(...this.subarray(offset, offset + 4));
  }
}

const TAG: IGetToken<string, Bytes> = {
  len: 4,
  get: (array, offset) => array.readTag(offset),
};

const bytes = new Bytes(8);
const next: number = UINT16_BE.put(bytes, 0, 0x1234);
const value: number = UINT8.get(bytes, next);
const tag: string = TAG.get(bytes, 0);

// @ts-expect-error A token for a subclass does not accept a plain Uint8Array.
TAG.get(new Uint8Array(4), 0);

// @ts-expect-error put() must return the next offset.
const invalid: IToken<number> = { len: 1, get: () => 0, put: () => undefined };

export { value, tag, invalid };
