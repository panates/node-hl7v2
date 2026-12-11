[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / OBRObject

# OBRObject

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

<a id="property-actioncode"></a> `ActionCode?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-alternateplacerordernumber"></a> `AlternatePlacerOrderNumber?`

</td>
<td>

[`CXObject`](CXObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-assistantresultinterpreter"></a> `AssistantResultInterpreter?`

</td>
<td>

 \| ( \| [`CM_NDLObject`](CM_NDLObject.md) \| [`CNObject`](CNObject.md) \| [`NDLObject`](NDLObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-chargetopractice"></a> `ChargeToPractice?`

</td>
<td>

 \| `string` \| [`CM_MOCObject`](CM_MOCObject.md) \| [`MOCObject`](MOCObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-collectionvolume"></a> `CollectionVolume?`

</td>
<td>

[`CQObject`](CQObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-collectoridentifier"></a> `CollectorIdentifier?`

</td>
<td>

([`CNObject`](CNObject.md) \| [`XCNObject`](XCNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-collectorscomment"></a> `CollectorSComment?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-dangercode"></a> `DangerCode?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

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

<a id="property-escortrequired"></a> `EscortRequired?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-fillerfield1"></a> `FillerField1?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-fillerfield2"></a> `FillerField2?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-fillerordernumber"></a> `FillerOrderNumber?`

</td>
<td>

 \| `string` \| [`CM_FILLERObject`](CM_FILLERObject.md) \| [`EIObject`](EIObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-fillersupplementalserviceinformation"></a> `FillerSupplementalServiceInformation?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-medicallynecessaryduplicateprocedurereason"></a> `MedicallyNecessaryDuplicateProcedureReason?`

</td>
<td>

[`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-numberofsamplecontainers"></a> `NumberOfSampleContainers?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationdatetime"></a> `ObservationDateTime?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationenddatetime"></a> `ObservationEndDateTime?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationgroupid"></a> `ObservationGroupID?`

</td>
<td>

[`EIObject`](EIObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-ordercallbackphonenumber"></a> `OrderCallbackPhoneNumber?`

</td>
<td>

(`string` \| [`XTNObject`](XTNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-orderingprovider"></a> `OrderingProvider?`

</td>
<td>

([`CNObject`](CNObject.md) \| [`XCNObject`](XCNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-parentobservationgroupid"></a> `ParentObservationGroupID?`

</td>
<td>

[`EIObject`](EIObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-parentorder"></a> `ParentOrder?`

</td>
<td>

[`EIPObject`](EIPObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-parentresult"></a> `ParentResult?`

</td>
<td>

 \| [`CEObject`](CEObject.md) \| [`CM_PARENT_RESULTObject`](CM_PARENT_RESULTObject.md) \| [`CM_PRLObject`](CM_PRLObject.md) \| [`PRLObject`](PRLObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-parentresultobservationidentifier"></a> `ParentResultObservationIdentifier?`

</td>
<td>

 \| `string` \| [`CM_EIPObject`](CM_EIPObject.md) \| [`EIPObject`](EIPObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-parentuniversalserviceidentifier"></a> `ParentUniversalServiceIdentifier?`

</td>
<td>

[`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-placerfield1"></a> `PlacerField1?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-placerfield2"></a> `PlacerField2?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-placerordernumber"></a> `PlacerOrderNumber?`

</td>
<td>

 \| ( \| `string` \| [`CM_PLACERObject`](CM_PLACERObject.md) \| [`EIObject`](EIObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-placersupplementalserviceinformation"></a> `PlacerSupplementalServiceInformation?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-plannedpatienttransportcomment"></a> `PlannedPatientTransportComment?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-principalresultinterpreter"></a> `PrincipalResultInterpreter?`

</td>
<td>

 \| [`CM_NDLObject`](CM_NDLObject.md) \| [`CNObject`](CNObject.md) \| [`NDLObject`](NDLObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-priority"></a> `Priority?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-procedurecode"></a> `ProcedureCode?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CNEObject`](CNEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-procedurecodemodifier"></a> `ProcedureCodeModifier?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CNEObject`](CNEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-quantitytiming"></a> `QuantityTiming?`

</td>
<td>

(`string` \| [`TQObject`](TQObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-reasonforstudy"></a> `ReasonForStudy?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-relevantclinicalinformation"></a> `RelevantClinicalInformation?`

</td>
<td>

(`string` \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requesteddatetime"></a> `RequestedDateTime?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-resultcopiesto"></a> `ResultCopiesTo?`

</td>
<td>

([`CNObject`](CNObject.md) \| [`XCNObject`](XCNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-resulthandling"></a> `ResultHandling?`

</td>
<td>

`string` \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-resultsrptstatuschngdatetime"></a> `ResultsRptStatusChngDateTime?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-resultstatus"></a> `ResultStatus?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-scheduleddatetime"></a> `ScheduledDateTime?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-setid"></a> `SetID?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-specimenactioncode"></a> `SpecimenActionCode?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-specimenreceiveddatetime"></a> `SpecimenReceivedDateTime?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-specimensource"></a> `SpecimenSource?`

</td>
<td>

 \| `string` \| [`CM_SPSObject`](CM_SPSObject.md) \| [`SPSObject`](SPSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-technician"></a> `Technician?`

</td>
<td>

 \| ( \| [`CM_NDLObject`](CM_NDLObject.md) \| [`CNObject`](CNObject.md) \| [`NDLObject`](NDLObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-transcriptionist"></a> `Transcriptionist?`

</td>
<td>

 \| ( \| [`CM_NDLObject`](CM_NDLObject.md) \| [`CNObject`](CNObject.md) \| [`NDLObject`](NDLObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-transportarranged"></a> `TransportArranged?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-transportarrangementresponsibility"></a> `TransportArrangementResponsibility?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-transportationmode"></a> `TransportationMode?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-transportlogisticsofcollectedsample"></a> `TransportLogisticsOfCollectedSample?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-universalserviceidentifier"></a> `UniversalServiceIdentifier?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
</tbody>
</table>
