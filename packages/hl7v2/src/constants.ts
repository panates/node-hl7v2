/** The default field separator (MSH-1): `|` */
export const FIELD_SEPARATOR = '|';
/** The default component separator, the first character of MSH-2: `^` */
export const COMPONENT_SEPARATOR = '^';
/** The default repetition separator, the second character of MSH-2: `~` */
export const REPETITION_SEPARATOR = '~';
/** The default escape character, the third character of MSH-2: a single backslash */
export const ESCAPE_CHARACTER = '\\';
/** The default sub-component separator, the fourth character of MSH-2: `&` */
export const SUBCOMPONENT_SEPARATOR = '&';
/** Carriage return (`0x0D`), the segment terminator */
export const CR = '\x0D';
/** Line feed (`0x0A`) */
export const LF = '\x0A';
/** Vertical tab (`0x0B`), the MLLP start block */
export const VT = '\x0B';
/** File separator (`0x1C`), the MLLP end block, followed by a CR */
export const FS = '\x1C';
