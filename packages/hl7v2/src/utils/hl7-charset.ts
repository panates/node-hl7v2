import anyAscii from 'any-ascii';
import iconv from 'iconv-lite';

/**
 * HL7 table 0211 (MSH-18) values mapped to iconv-lite encoding names:
 * `ASCII`, `8859/1` to `8859/9`, `8859/15`, `ISO IR6`, `ISO IR14`,
 * `ISO IR87`, `ISO IR159`, `GB 18030-2000`, `KS X 1001`, `CNS 11643-1992`,
 * `BIG-5`, `UNICODE` (UTF-8), `UNICODE UTF-8`, `UNICODE UTF-16` and
 * `UNICODE UTF-32`. A value not listed here is tried as an encoding name as
 * it is. The object can be changed to add mappings.
 *
 * @example
 * ```ts
 * HL7_CHARSET_ENCODINGS.ANSI = 'windows-1254';
 * ```
 */
export const HL7_CHARSET_ENCODINGS: Record<string, string> = {
  ASCII: 'ascii',
  '8859/1': 'latin1',
  '8859/2': 'latin2',
  '8859/3': 'ISO-8859-3',
  '8859/4': 'ISO-8859-4',
  '8859/5': 'ISO-8859-5',
  '8859/6': 'ISO-8859-6',
  '8859/7': 'ISO-8859-7',
  '8859/8': 'ISO-8859-8',
  '8859/9': 'latin5',
  '8859/15': 'latin9',
  'ISO IR6': 'ascii',
  'ISO IR14': 'ISO-2022-JP',
  'ISO IR87': 'ISO-2022-JP',
  'ISO IR159': 'ISO-2022-JP-2',
  'GB 18030-2000': 'gb18030',
  'KS X 1001': 'EUC-KR',
  'CNS 11643-1992': 'EUC-TW',
  'BIG-5': 'Big5',
  /* Deprecated in HL7 and ambiguous; read as UTF-8, as other HL7 systems read it */
  UNICODE: 'utf8',
  'UNICODE UTF-8': 'utf8',
  /* With a byte order mark, as Java's UTF-16/UTF-32 write them; a BOM selects the byte order on decode */
  'UNICODE UTF-16': 'utf16',
  'UNICODE UTF-32': 'utf32',
};

/** The MSH-18 value a new message gets: `UNICODE UTF-8`. */
export const DEFAULT_HL7_CHARSET = 'UNICODE UTF-8';

const UNICODE_ENCODINGS = new Set([
  'utf8',
  'utf16le',
  'utf16be',
  'utf16',
  'utf32le',
  'utf32be',
  'utf32',
  'ucs2',
  'cesu8',
]);

const BYTE_ORDER_MARKS: [bytes: number[], encoding: string][] = [
  [[0xef, 0xbb, 0xbf], 'utf8'],
  [[0xff, 0xfe, 0x00, 0x00], 'utf32le'],
  [[0x00, 0x00, 0xfe, 0xff], 'utf32be'],
  [[0xff, 0xfe], 'utf16le'],
  [[0xfe, 0xff], 'utf16be'],
];

/**
 * Detects a byte order mark at the start of a buffer, after an optional MLLP
 * start block: UTF-8, UTF-16 LE or BE, UTF-32 LE or BE. A message encoded in
 * UTF-16 or UTF-32 can only be recognized this way: its MSH segment cannot be
 * read before its encoding is known.
 *
 * @param input - The bytes.
 * @returns The iconv-lite encoding and the payload without the start block,
 *   the byte order mark and the MLLP end block; `undefined` when there is no
 *   byte order mark.
 */
export function detectByteOrderMark(input: Buffer):
  | {
      /** The iconv-lite encoding the byte order mark names. */
      encoding: string;
      /** The payload, without framing and byte order mark. */
      data: Buffer;
    }
  | undefined {
  const start = input[0] === 0x0b ? 1 : 0;
  for (const [bytes, encoding] of BYTE_ORDER_MARKS) {
    if (bytes.every((b, i) => input[start + i] === b)) {
      let end = input.length;
      /* The MLLP end block (FS CR) is written as single bytes */
      if (input[end - 1] === 0x0d && input[end - 2] === 0x1c) end -= 2;
      else if (input[end - 1] === 0x1c) end -= 1;
      return { encoding, data: input.subarray(start + bytes.length, end) };
    }
  }
}

/**
 * Returns the character set an MSH-18 value names: the first component of
 * its first non-empty repetition, trimmed. HL7 allows the first repetition to
 * be empty (`~UNICODE UTF-8`), meaning the default single-byte set plus the
 * ones listed after it.
 *
 * @param value - The MSH-18 value, as HL7 text.
 * @param repetitionSeparator - Default `~`.
 * @param componentSeparator - Default `^`.
 * @returns The character set, or `undefined` for an empty value.
 *
 * @example
 * ```ts
 * charsetFromMSH18('~UNICODE UTF-8'); // 'UNICODE UTF-8'
 * ```
 */
export function charsetFromMSH18(
  value: string | undefined,
  repetitionSeparator = '~',
  componentSeparator = '^',
): string | undefined {
  if (!value) return;
  for (const rep of value.split(repetitionSeparator)) {
    const charset = rep.split(componentSeparator)[0].trim();
    if (charset) return charset;
  }
}

/**
 * Resolves an HL7 character set (MSH-18) to an iconv-lite encoding name, as
 * `findHL7Encoding(charset)`, falling back to `findHL7Encoding(defaultCharset)`
 * and then to `'utf-8'`.
 *
 * @param charset - The MSH-18 value.
 * @param defaultCharset - The character set to use when `charset` is empty
 *   or unknown. Default `'utf-8'`.
 * @returns The iconv-lite encoding name.
 *
 * @example
 * ```ts
 * resolveHL7Encoding('8859/9'); // 'latin5'
 * resolveHL7Encoding('ANSI'); // 'utf-8', unless ANSI is mapped
 * ```
 */
export function resolveHL7Encoding(
  charset?: string,
  defaultCharset = 'utf-8',
): string {
  return findHL7Encoding(charset) ?? findHL7Encoding(defaultCharset) ?? 'utf-8';
}

/**
 * Returns the iconv-lite encoding an MSH-18 value names, through
 * `HL7_CHARSET_ENCODINGS` or as an iconv-lite encoding name itself. `ANSI`
 * names none: it means whatever code page the sender's Windows uses. Map it
 * when you know it.
 *
 * @param charset - The MSH-18 value.
 * @returns The encoding name, or `undefined` when the value names none this
 *   library knows.
 *
 * @example
 * ```ts
 * HL7_CHARSET_ENCODINGS.ANSI = 'windows-1254';
 * findHL7Encoding('ANSI'); // 'windows-1254'
 * ```
 */
export function findHL7Encoding(charset?: string): string | undefined {
  if (!charset) return;
  const encoding = HL7_CHARSET_ENCODINGS[charset] || charset;
  return iconv.encodingExists(encoding) ? encoding : undefined;
}

/**
 * Encodes HL7 text with a character set, resolved with
 * `resolveHL7Encoding(charset, defaultCharset)`. A character the encoding
 * cannot represent is transliterated to its closest ASCII form (`Ş` becomes
 * `S`) instead of becoming `?`. Delimiters, CR and LF a transliteration would
 * produce (`＾` to `^`) are dropped, so the message structure cannot change.
 * UTF-16 is written big-endian after a byte order mark (`FE FF`); other
 * Unicode encodings are encoded as they are.
 *
 * @param str - The HL7 text.
 * @param charset - The MSH-18 value.
 * @param delimiters - The characters a transliteration must not produce.
 *   Default: the default field separator and encoding characters.
 * @param defaultCharset - The character set to use when `charset` is empty
 *   or unknown. Default UTF-8.
 * @returns The encoded text.
 *
 * @example
 * ```ts
 * encodeHL7String('Şahin', 'ASCII').toString(); // 'Sahin'
 * ```
 */
export function encodeHL7String(
  str: string,
  charset?: string,
  delimiters = '|^~\\&',
  defaultCharset?: string,
): Buffer {
  const encoding = resolveHL7Encoding(charset, defaultCharset);
  const canonical = encoding.toLowerCase().replace(/[^a-z0-9]/g, '');
  /* UTF-16 as Java writes it: big-endian after a BOM (FE FF) */
  if (canonical === 'utf16') {
    return Buffer.concat([
      Buffer.from([0xfe, 0xff]),
      iconv.encode(str, 'utf16be'),
    ]);
  }
  if (UNICODE_ENCODINGS.has(canonical)) return iconv.encode(str, encoding);

  const representable = new Map<string, boolean>();
  let out = '';
  for (const ch of str) {
    if (ch.charCodeAt(0) < 0x80) {
      out += ch;
      continue;
    }
    let ok = representable.get(ch);
    if (ok === undefined) {
      ok = iconv.decode(iconv.encode(ch, encoding), encoding) === ch;
      representable.set(ch, ok);
    }
    if (ok) out += ch;
    else {
      for (const c of anyAscii(ch)) {
        if (!delimiters.includes(c) && c !== '\r' && c !== '\n') out += c;
      }
    }
  }
  return iconv.encode(out, encoding);
}
