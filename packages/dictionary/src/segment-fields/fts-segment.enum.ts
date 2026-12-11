/**
 * Field positions of the FTS segment (File Trailer), every version together.
 * Defined in 2.1 to 2.9.
 */
export enum FTSSegment {
  /** FTS-1 File Batch Count (NM). */
  FileBatchCount = 1,
  /** FTS-2 File Trailer Comment (ST). */
  FileTrailerComment = 2,
}
