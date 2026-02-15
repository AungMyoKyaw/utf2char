# utf2char

> Decode \uXXXX to UTF-8 Character

[![Build Status][travis]][travis-url]
[![code style: prettier][prettier]][prettier-url]
[![npm][npm-download]][npm-dl-url]
[![contributions welcome][contri]][contri-url]
[![License: MIT][license]][license-url]

---

A simple utility to decode Unicode escape sequences (`\uXXXX`) into readable UTF-8 characters. Useful for decoding JSON responses, working with internationalization, or processing text files containing Unicode escape sequences.

## Example

It decodes:

```shell
\u1000\u1001\u1002\u1003\u1004\u1005\u1006\u1007\u1008\u1009\u1010\u1011\u1012\u1013\u1014\u1015\u1016\u1017\u1018\u1019\u1020\u1021
```

to:

```shell
ကခဂဃငစဆဇဈဉတထဒဓနပဖဗဘမဠအ
```

## Installation

```shell
npm install --save utf2char
```

## Usage

### Programmatic

```javascript
const utf2char = require('utf2char');

const mystr = '\u1000\u1001\u1002\u1003\u1004\u1005\u1006\u1007\u1008\u1009\u1010\u1011\u1012\u1013\u1014\u1015\u1016\u1017\u1018\u1019\u1020\u1021';

const decodedStr = utf2char(mystr);
console.log(decodedStr); // ကခဂဃငစဆဇဈဉတထဒဓနပဖဗဘမဠအ
```

#### With File Path (writes to a new file)

```javascript
const utf2char = require('utf2char');

// Reads the file, decodes, and writes to 'myfile.txt.new'
utf2char(fileContent, '/path/to/myfile.txt');
```

### CLI

Install globally to use the CLI feature:

```shell
npm install -g utf2char
```

#### Create a new decoded file

```shell
utf2char filepath  # generates filepath.new with decoded \uXXXX
```

#### Overwrite the original file

```shell
utf2char filepath -o  # overwrites the original file with decoded content
```

## API

### `utf2char(str, [filePath])`

- `str` (string): The string containing Unicode escape sequences to decode
- `filePath` (string, optional): If provided, writes the decoded content to a file
  - Without `-o` flag: creates a new file with `.new` extension
  - With `-o` flag: overwrites the original file

**Returns:** The decoded string if no `filePath` is provided, otherwise writes to file.

## Supported Unicode Patterns

The library supports standard Unicode escape sequences in the format `\uXXXX` where `XXXX` is a 4-digit hexadecimal number.

Examples:
- `\u0041` decodes to `A`
- `\u4e2d\u6587` decodes to `中文`
- `\u1000` decodes to `က` (Myanmar character)

## Development

### Setup

```shell
git clone https://github.com/AungMyoKyaw/utf2char.git
cd utf2char
npm install
```

### Build

```shell
npm run build
```

### Test

```shell
npm test
```

## License

MIT © [Aung Myo Kyaw](https://github.com/AungMyoKyaw)

[contri]: https://img.shields.io/badge/contributions-welcome-brightgreen.svg?style=flat-square
[contri-url]: https://github.com/AungMyoKyaw/utf2char/issues
[travis]: https://img.shields.io/travis/AungMyoKyaw/utf2char/master.svg?style=flat-square
[travis-url]: https://travis-ci.org/AungMyoKyaw/utf2char
[npm-download]: https://img.shields.io/npm/dt/utf2char.svg?style=flat-square
[npm-dl-url]: https://www.npmjs.com/package/utf2char
[license]: https://img.shields.io/badge/License-MIT-brightgreen.svg?style=flat-square
[license-url]: https://opensource.org/licenses/MIT
[prettier]: https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=flat-square
[prettier-url]: https://github.com/prettier/prettier
