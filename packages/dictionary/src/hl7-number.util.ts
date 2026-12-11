/*
 * HL7 numbers. NM is an optional sign, digits and an optional decimal
 * point - "12.5", "-3", ".5" - with no exponent, no thousands separator and
 * no decimal comma; SI a non-negative integer. A value is read as written in
 * that form only: "12,5" is not twelve.
 */

const NM = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;
const SI = /^\d+$/;

/**
 * The number a value holds, when a JavaScript number holds it exactly;
 * otherwise the text, as written - "12345678901234567890" is not rounded
 */
function asNumber(text: string): number | string {
  const n = Number(text);
  const digits = text.replace(/^[+-]/, '').replace('.', '').replace(/^0+/, '');
  return digits.length <= 15 ? n : text;
}

/**
 * The value conversion of the NM type. NM is an optional sign, digits and an
 * optional decimal point (`12.5`, `-3`, `.5`), with no exponent, no thousands
 * separator and no decimal comma: `'12,5'` is refused, not read as twelve.
 *
 * A finite number is returned as it is. Text in NM's form (trimmed) is
 * returned as a number when a JavaScript number holds it exactly (15
 * significant digits or fewer), otherwise as the text, unrounded.
 *
 * @param value - A number, or text in NM's form
 * @returns The number, or the text when a number cannot hold it exactly
 * @throws TypeError for a number that is not finite, or text not in NM's form
 *
 * @example
 * ```ts
 * toHL7Number('12.5'); // 12.5
 * toHL7Number('.5'); // 0.5
 * toHL7Number('12345678901234567890'); // '12345678901234567890'
 * toHL7Number('1e3'); // throws TypeError
 * ```
 */
export function toHL7Number(value: unknown): number | string {
  if (typeof value === 'number') {
    if (!Number.isFinite(value))
      throw new TypeError(`Value "${value}" is not a number`);
    return value;
  }
  const text = String(value ?? '').trim();
  if (!NM.test(text)) {
    throw new TypeError(`Value "${value}" is not a valid HL7 number (NM)`);
  }
  return asNumber(text);
}

/**
 * The value conversion of the SI type, a non-negative integer. A non-negative
 * integer number is returned as it is; text of digits is returned as
 * `toHL7Number()` returns it.
 *
 * @param value - A number, or text of digits
 * @returns The number, or the text when a number cannot hold it exactly
 * @throws TypeError for anything that is not a non-negative integer
 *
 * @example
 * ```ts
 * toHL7SequenceId('42'); // 42
 * toHL7SequenceId(-1); // throws TypeError
 * ```
 */
export function toHL7SequenceId(value: unknown): number | string {
  if (typeof value === 'number') {
    if (!Number.isInteger(value) || value < 0) {
      throw new TypeError(
        `Value "${value}" is not a valid HL7 sequence ID (SI)`,
      );
    }
    return value;
  }
  const text = String(value ?? '').trim();
  if (!SI.test(text)) {
    throw new TypeError(`Value "${value}" is not a valid HL7 sequence ID (SI)`);
  }
  return asNumber(text);
}
