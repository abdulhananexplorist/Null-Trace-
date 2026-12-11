export const MIN_LENGTH = 8;
export const MAX_LENGTH = 20;

const engUpper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const engLower = 'abcdefghijklmnopqrstuvwxyz';
const numbers = '0123456789';
const symbols = '!@#$%^&*()-_=+[]{}|;:,.<>?/~';
const urlSafeSymbols = '-_.~@';
const codes = ['X7K', 'M4Z', 'Q8R', 'V3N', 'T1P', 'A9B', 'C5D', 'E2F', 'G6H', 'J0L'];
const words = ['echo', 'nova', 'flux', 'bolt', 'apex', 'zero', 'core', 'sync', 'void', 'lynx'];

export function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash === -2147483648 ? 0 : Math.abs(hash);
}

export function obfuscatePassword(input: string, urlSafe: boolean): string {
  const hash = simpleHash(input);
  const symSet = urlSafe ? urlSafeSymbols : symbols;

  // 1. Shift each character code by +3
  let shifted = '';
  for (let i = 0; i < input.length; i++) {
    shifted += String.fromCharCode(input.charCodeAt(i) + 3);
  }

  // 2. Substitute characters at indices where (hash + i) % 3 === 0
  let substituted = '';
  for (let i = 0; i < shifted.length; i++) {
    if ((hash + i) % 3 === 0) {
      const charCode = shifted.charCodeAt(i);
      substituted += engUpper[(charCode + hash) % engUpper.length];
    } else {
      substituted += shifted[i];
    }
  }

  // 3. Append codes[hash % codes.length]
  let transformed = substituted + codes[hash % codes.length];

  // 4. Append codes[(hash + 7) % codes.length]
  transformed += codes[(hash + 7) % codes.length];

  // 5. Append '-' + words[hash % words.length] + '-'
  transformed += '-' + words[hash % words.length] + '-';

  // 6. Insert numbers[hash % numbers.length] at index 5
  transformed =
    transformed.slice(0, 5) +
    numbers[hash % numbers.length] +
    transformed.slice(5);

  // 7. Insert symSet[hash % symSet.length] at index 8
  transformed =
    transformed.slice(0, 8) +
    symSet[hash % symSet.length] +
    transformed.slice(8);

  // 8. Reverse the string
  let reversed = transformed.split('').reverse().join('');

  // 9. For each character at index i, if (hash + i) % 4 === 0, append engLower[(hash + i) % engLower.length]
  const baseLength = reversed.length;
  let appended = reversed;
  for (let i = 0; i < baseLength; i++) {
    if ((hash + i) % 4 === 0) {
      appended += engLower[(hash + i) % engLower.length];
    }
  }

  // 10. Permute characters using indices (hash + i) % len, take first 19 chars + symSet[(hash + 2) % symSet.length], cap at 20 chars
  const chars = appended.split('');
  const len = chars.length;
  for (let i = 0; i < len; i++) {
    const targetIdx = (hash + i) % len;
    const temp = chars[i];
    chars[i] = chars[targetIdx];
    chars[targetIdx] = temp;
  }

  let output =
    chars.join('').slice(0, 19) + symSet[(hash + 2) % symSet.length];
  output = output.slice(0, 20);

  if (urlSafe) {
    output = output.replace(/[^A-Za-z0-9\-_.~@]/g, '');
  }

  return output;
}
