/**
 * Component positions of the CD data type (Channel Definition), every version together.
 * Defined in 2.3 to 2.9.
 */
export enum CDType {
  /** CD-1 Channel Identifier (WVI). */
  ChannelIdentifier = 1,
  /** CD-2 Waveform Source (WVS). */
  WaveformSource = 2,
  /** CD-3 Channel Sensitivity and Units (CSU). */
  ChannelSensitivityAndUnits = 3,
  /** CD-4 Channel Calibration Parameters (CCP). */
  ChannelCalibrationParameters = 4,
  /** CD-5 Channel Sampling Frequency (NM). */
  ChannelSamplingFrequency = 5,
  /** CD-6 Minimum and Maximum Data Values (NR). */
  MinimumAndMaximumDataValues = 6,
}
