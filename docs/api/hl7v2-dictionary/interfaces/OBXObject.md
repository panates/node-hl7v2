[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / OBXObject

# OBXObject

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

<a id="property-datetimeoftheanalysis"></a> `DateTimeOfTheAnalysis?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-datetimeoftheobservation"></a> `DateTimeOfTheObservation?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-effectivedateofreferencerange"></a> `EffectiveDateOfReferenceRange?`

</td>
<td>

`string` \| [`TSObject`](TSObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-equipmentinstanceidentifier"></a> `EquipmentInstanceIdentifier?`

</td>
<td>

[`EIObject`](EIObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-interpretationcodes"></a> `InterpretationCodes?`

</td>
<td>

(`string` \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-localprocesscontrol"></a> `LocalProcessControl?`

</td>
<td>

[`CWEObject`](CWEObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-moodcode"></a> `MoodCode?`

</td>
<td>

[`CNEObject`](CNEObject.md) \| [`XCNObject`](XCNObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-natureofabnormaltest"></a> `NatureOfAbnormalTest?`

</td>
<td>

`string`[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationidentifier"></a> `ObservationIdentifier?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationinstanceidentifier"></a> `ObservationInstanceIdentifier?`

</td>
<td>

[`EIObject`](EIObject.md) \| [`XADObject`](XADObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationmethod"></a> `ObservationMethod?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationrelatedspecimenidentifier"></a> `ObservationRelatedSpecimenIdentifier?`

</td>
<td>

[`EIPObject`](EIPObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationresultstatus"></a> `ObservationResultStatus?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationsite"></a> `ObservationSite?`

</td>
<td>

([`CWEObject`](CWEObject.md) \| [`XONObject`](XONObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationsubid"></a> `ObservationSubID?`

</td>
<td>

`string` \| `number` \| [`OGObject`](OGObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationsubtype"></a> `ObservationSubType?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationtype"></a> `ObservationType?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationvalue"></a> `ObservationValue?`

</td>
<td>

[`HL7VariesValue`](../type-aliases/HL7VariesValue.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-observationvalueabsentreason"></a> `ObservationValueAbsentReason?`

</td>
<td>

[`CWEObject`](CWEObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-patientresultsreleasecategory"></a> `PatientResultsReleaseCategory?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-performingorganizationaddress"></a> `PerformingOrganizationAddress?`

</td>
<td>

[`XADObject`](XADObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-performingorganizationmedicaldirector"></a> `PerformingOrganizationMedicalDirector?`

</td>
<td>

[`XCNObject`](XCNObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-performingorganizationname"></a> `PerformingOrganizationName?`

</td>
<td>

[`XONObject`](XONObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-probability"></a> `Probability?`

</td>
<td>

(`string` \| `number`)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-producersid"></a> `ProducerSID?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-referencesrange"></a> `ReferencesRange?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-responsibleobserver"></a> `ResponsibleObserver?`

</td>
<td>

([`CNObject`](CNObject.md) \| [`XCNObject`](XCNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-rootcause"></a> `RootCause?`

</td>
<td>

[`CWEObject`](CWEObject.md) \| `null`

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

<a id="property-units"></a> `Units?`

</td>
<td>

`string` \| [`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-userdefinedaccesschecks"></a> `UserDefinedAccessChecks?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-valuetype"></a> `ValueType?`

</td>
<td>

`string` \| `null`

</td>
</tr>
</tbody>
</table>
