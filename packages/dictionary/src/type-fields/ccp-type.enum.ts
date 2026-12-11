/**
 * Component positions of the CCP data type (Channel Calibration Parameters), every version together.
 * Defined in 2.3.1 to 2.9.
 */
export enum CCPType {
  /** CCP-1 Channel Calibration Sensitivity Correction Factor (NM). */
  ChannelCalibrationSensitivityCorrectionFactor = 1,
  /** CCP-2 Channel Calibration Baseline (NM). */
  ChannelCalibrationBaseline = 2,
  /** CCP-3 Channel Calibration Time Skew (NM). */
  ChannelCalibrationTimeSkew = 3,
}
