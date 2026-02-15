/**
 * Decodes Unicode escape sequences (\uXXXX) to their corresponding UTF-8 characters.
 * @param str - The input string containing Unicode escape sequences
 * @param filePath - Optional file path to write the decoded content
 * @returns The decoded string if no filePath is provided, undefined otherwise
 * @throws TypeError if input is not a string
 */
declare function utf2char(str: string, filePath?: string): string | undefined;

export = utf2char;
