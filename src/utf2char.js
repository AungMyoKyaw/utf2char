#!/usr/bin/env node

const fs = require('fs');

/**
 * Decodes Unicode escape sequences (\uXXXX) to their corresponding UTF-8 characters.
 * @param {string} mystr - The input string containing Unicode escape sequences
 * @param {string} [filePath] - Optional file path to write the decoded content
 * @returns {string|undefined} - Returns the decoded string if no filePath is provided
 */
const toStr = (mystr, filePath) => {
  if (typeof mystr !== 'string') {
    throw new TypeError('Input must be a string');
  }

  // Match all Unicode escape sequences in the format \uXXXX
  const utfList = mystr.match(/\\u.{4}/gm) || [];
  let result = mystr;

  utfList.forEach((word) => {
    const codePoint = parseInt(word.slice(-4), 16);
    const wordRegex = new RegExp(`\\${word}`, 'gm');
    result = result.replace(wordRegex, String.fromCodePoint(codePoint));
  });

  if (filePath) {
    const outputPath = process.argv[3] === '-o' ? filePath : `${filePath}.new`;
    fs.writeFileSync(outputPath, result, 'utf8');
    console.log('Successfully Decoded :-)');
  } else {
    return result;
  }
};

// CLI handling
const filePath = process.argv[2];

if (filePath && fs.existsSync(filePath)) {
  try {
    const stats = fs.lstatSync(filePath);
    if (!stats.isDirectory()) {
      const content = fs.readFileSync(filePath, 'utf8');
      toStr(content, filePath);
    } else {
      console.error('Error: Provided path is a directory, not a file');
      process.exit(1);
    }
  } catch (err) {
    console.error(`Error reading file: ${err.message}`);
    process.exit(1);
  }
} else if (filePath) {
  console.error('Error: File not found');
  process.exit(1);
} else {
  console.log('Please provide a file path :-)');
}

module.exports = toStr;
