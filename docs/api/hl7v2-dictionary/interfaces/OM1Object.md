[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / OM1Object

# OM1Object

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-addressofoutsidesite"></a> `AddressOfOutsideSite?`

</td>
<td>

 \| ( \| [`ADObject`](ADObject.md) \| [`CEObject`](CEObject.md) \| [`XADObject`](XADObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-agerestriction"></a> `AgeRestriction?`

</td>
<td>

[`NRObject`](NRObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-challengeinformation"></a> `ChallengeInformation?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-codedrepresentationofmethod"></a> `CodedRepresentationOfMethod?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-confidentialitycode"></a> `ConfidentialityCode?`

</td>
<td>

(`string` \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-contraindicationstoobservations"></a> `ContraindicationsToObservations?`

</td>
<td>

 \| (`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-datetimestampforanychangeindefinitionfortheobservation"></a> `DateTimeStampForAnyChangeInDefinitionForTheObservation?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-descriptionoftestmethods"></a> `DescriptionOfTestMethods?`

</td>
<td>

`string`[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-diagnosticservsectid"></a> `DiagnosticServSectID?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-effectivedatetimeofchange"></a> `EffectiveDateTimeOfChange?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-exclusivetest"></a> `ExclusiveTest?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-factorsthatmayaffecttheobservation"></a> `FactorsThatMayAffectTheObservation?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-fixedcannedmessage"></a> `FixedCannedMessage?`

</td>
<td>

 \| (`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-genderrestriction"></a> `GenderRestriction?`

</td>
<td>

[`CWEObject`](CWEObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-identityofinstrumentusedtoperformthisstudy"></a> `IdentityOfInstrumentUsedToPerformThisStudy?`

</td>
<td>

 \| (`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-interpretationofobservations"></a> `InterpretationOfObservations?`

</td>
<td>

(`string` \| [`CEObject`](CEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-kindofquantityobserved"></a> `KindOfQuantityObserved?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-modalityofimagingmeasurement"></a> `ModalityOfImagingMeasurement?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-natureofservicetestobservation"></a> `NatureOfServiceTestObservation?`

</td>
<td>

`string` \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationdescription"></a> `ObservationDescription?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationidentifierassociatedwithproducersservicetestobservationid"></a> `ObservationIdentifierAssociatedWithProducerSServiceTestObservationID?`

</td>
<td>

[`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationproducingdepartmentsection"></a> `ObservationProducingDepartmentSection?`

</td>
<td>

 \| (`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationsrequiredtointerpretthisobservation"></a> `ObservationsRequiredToInterpretThisObservation?`

</td>
<td>

 \| (`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-orderability"></a> `Orderability?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-othernames"></a> `OtherNames?`

</td>
<td>

(`string` \| [`CEObject`](CEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-othernames51"></a> `OtherNames51?`

</td>
<td>

`string`[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-otherservicetestobservationidsfortheobservation"></a> `OtherServiceTestObservationIDsForTheObservation?`

</td>
<td>

 \| (`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-outsidesiteswhereobservationmaybeperformed"></a> `OutsideSiteSWhereObservationMayBePerformed?`

</td>
<td>

 \| (`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-patientpreparation"></a> `PatientPreparation?`

</td>
<td>

(`string` \| [`CEObject`](CEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-permitteddatatypes"></a> `PermittedDataTypes?`

</td>
<td>

(`string` \| [`CEObject`](CEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-phonenumberofoutsidesite"></a> `PhoneNumberOfOutsideSite?`

</td>
<td>

 \| (`string` \| [`ADObject`](ADObject.md) \| [`XTNObject`](XTNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-pointversusinterval"></a> `PointVersusInterval?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-portabledeviceindicator"></a> `PortableDeviceIndicator?`

</td>
<td>

(`string` \| [`CEObject`](CEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-preferredlongnamefortheobservation"></a> `PreferredLongNameForTheObservation?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-preferredreportnamefortheobservation"></a> `PreferredReportNameForTheObservation?`

</td>
<td>

`string`[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-preferredshortnameormnemonicfortheobservation"></a> `PreferredShortNameOrMnemonicForTheObservation?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-priorresutsinstructions"></a> `PriorResutsInstructions?`

</td>
<td>

`string`[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-proceduremedication"></a> `ProcedureMedication?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-processingpriority"></a> `ProcessingPriority?`

</td>
<td>

(`string` \| `number`)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-processingtime"></a> `ProcessingTime?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-producerid"></a> `ProducerID?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-producersservicetestobservationid"></a> `ProducerSServiceTestObservationID?`

</td>
<td>

 \| `string` \| `number` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-reflextestsobservations"></a> `ReflexTestsObservations?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-relationshipmodifier"></a> `RelationshipModifier?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-replacementproducersservicetestobservationid"></a> `ReplacementProducerSServiceTestObservationID?`

</td>
<td>

[`CWEObject`](CWEObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-reportdisplayorder"></a> `ReportDisplayOrder?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-reportingpriority"></a> `ReportingPriority?`

</td>
<td>

`string`[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-reportsubheader"></a> `ReportSubheader?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-rulesthattriggerreflextesting"></a> `RulesThatTriggerReflexTesting?`

</td>
<td>

(`string` \| [`CEObject`](CEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-sequencenumbertestobservationmasterfile"></a> `SequenceNumberTestObservationMasterFile?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-servicetestobservationperformanceschedule"></a> `ServiceTestObservationPerformanceSchedule?`

</td>
<td>

`string`[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-specialinstructions"></a> `SpecialInstructions?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-specimenrequired"></a> `SpecimenRequired?`

</td>
<td>

`string`[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-targetanatomicsiteoftest"></a> `TargetAnatomicSiteOfTest?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-taxonomicclassificationcode"></a> `TaxonomicClassificationCode?`

</td>
<td>

[`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-telephonenumberofsection"></a> `TelephoneNumberOfSection?`

</td>
<td>

(`string` \| [`XTNObject`](XTNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-testcategory"></a> `TestCategory?`

</td>
<td>

[`CWEObject`](CWEObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-typicalturnaroundtime"></a> `TypicalTurnAroundTime?`

</td>
<td>

`string` \| `number` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-typicalturnaroundtime57"></a> `TypicalTurnAroundTime57?`

</td>
<td>

[`CQObject`](CQObject.md) \| `null`

</td>
</tr>
</tbody>
</table>
