/**
 * Field positions of the SAC segment (Specimen Container detail), every version together.
 * Defined in 2.4 to 2.9.
 */
export enum SACSegment {
  /** SAC-1 External Accession Identifier (EI). */
  ExternalAccessionIdentifier = 1,
  /** SAC-2 Accession Identifier (EI). */
  AccessionIdentifier = 2,
  /** SAC-3 Container Identifier (EI). */
  ContainerIdentifier = 3,
  /** SAC-4 Primary (Parent) Container Identifier (EI). */
  PrimaryParentContainerIdentifier = 4,
  /** SAC-5 Equipment Container Identifier (EI). */
  EquipmentContainerIdentifier = 5,
  /** SAC-6 Specimen Source (SPS). In 2.4 to 2.6 only. */
  SpecimenSource = 6,
  /** SAC-7 Registration Date/Time (DTM). */
  RegistrationDateTime = 7,
  /** SAC-8 Container Status (CWE). */
  ContainerStatus = 8,
  /** SAC-9 Carrier Type (CWE). */
  CarrierType = 9,
  /** SAC-10 Carrier Identifier (EI). */
  CarrierIdentifier = 10,
  /** SAC-11 Position in Carrier (NA). */
  PositionInCarrier = 11,
  /** SAC-12 Tray Type - SAC (CWE). */
  TrayTypeSAC = 12,
  /** SAC-13 Tray Identifier (EI). */
  TrayIdentifier = 13,
  /** SAC-14 Position in Tray (NA). */
  PositionInTray = 14,
  /** SAC-15 Location (CWE). */
  Location = 15,
  /** SAC-16 Container Height (NM). */
  ContainerHeight = 16,
  /** SAC-17 Container Diameter (NM). */
  ContainerDiameter = 17,
  /** SAC-18 Barrier Delta (NM). */
  BarrierDelta = 18,
  /** SAC-19 Bottom Delta (NM). */
  BottomDelta = 19,
  /** SAC-20 Container Height/Diameter/Delta Units (CWE). */
  ContainerHeightDiameterDeltaUnits = 20,
  /** SAC-21 Container Volume (NM). */
  ContainerVolume = 21,
  /** SAC-22 Available Specimen Volume (NM). */
  AvailableSpecimenVolume = 22,
  /** SAC-23 Initial Specimen Volume (NM). */
  InitialSpecimenVolume = 23,
  /** SAC-24 Volume Units (CWE). */
  VolumeUnits = 24,
  /** SAC-25 Separator Type (CWE). */
  SeparatorType = 25,
  /** SAC-26 Cap Type (CWE). */
  CapType = 26,
  /** SAC-27 Additive (CWE). */
  Additive = 27,
  /** SAC-28 Specimen Component (CWE). */
  SpecimenComponent = 28,
  /** SAC-29 Dilution Factor (SN). */
  DilutionFactor = 29,
  /** SAC-30 Treatment (CWE). */
  Treatment = 30,
  /** SAC-31 Temperature (SN). */
  Temperature = 31,
  /** SAC-32 Hemolysis Index (NM). */
  HemolysisIndex = 32,
  /** SAC-33 Hemolysis Index Units (CWE). */
  HemolysisIndexUnits = 33,
  /** SAC-34 Lipemia Index (NM). */
  LipemiaIndex = 34,
  /** SAC-35 Lipemia Index Units (CWE). */
  LipemiaIndexUnits = 35,
  /** SAC-36 Icterus Index (NM). */
  IcterusIndex = 36,
  /** SAC-37 Icterus Index Units (CWE). */
  IcterusIndexUnits = 37,
  /** SAC-38 Fibrin Index (NM). */
  FibrinIndex = 38,
  /** SAC-39 Fibrin Index Units (CWE). */
  FibrinIndexUnits = 39,
  /** SAC-40 System Induced Contaminants (CWE). */
  SystemInducedContaminants = 40,
  /** SAC-41 Drug Interference (CWE). */
  DrugInterference = 41,
  /** SAC-42 Artificial Blood (CWE). */
  ArtificialBlood = 42,
  /** SAC-43 Special Handling Code (CWE). */
  SpecialHandlingCode = 43,
  /** SAC-44 Other Environmental Factors (CWE). */
  OtherEnvironmentalFactors = 44,
  /** SAC-45 Container Length (CQ). In 2.9 only. */
  ContainerLength = 45,
  /** SAC-46 Container Width (CQ). In 2.9 only. */
  ContainerWidth = 46,
  /** SAC-47 Container Form (CWE). In 2.9 only. */
  ContainerForm = 47,
  /** SAC-48 Container Material (CWE). In 2.9 only. */
  ContainerMaterial = 48,
  /** SAC-49 Container Common Name (CWE). In 2.9 only. */
  ContainerCommonName = 49,
}
