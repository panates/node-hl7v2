[**node-hl7v2**](../../README.md)

***

[node-hl7v2](../../README.md) / [hl7v2-dictionary](../README.md) / RXOObject

# RXOObject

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

<a id="property-allowsubstitutions"></a> `AllowSubstitutions?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-delivertoaddress"></a> `DeliverToAddress?`

</td>
<td>

[`XADObject`](XADObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-delivertolocation"></a> `DeliverToLocation?`

</td>
<td>

[`CM_LA1Object`](CM_LA1Object.md) \| [`LA1Object`](LA1Object.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-delivertopatientlocation"></a> `DeliverToPatientLocation?`

</td>
<td>

[`PLObject`](PLObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-dispensinginterval"></a> `DispensingInterval?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-dispensingpharmacy"></a> `DispensingPharmacy?`

</td>
<td>

[`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-dispensingpharmacyaddress"></a> `DispensingPharmacyAddress?`

</td>
<td>

[`XADObject`](XADObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-indication"></a> `Indication?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-medicationinstanceidentifier"></a> `MedicationInstanceIdentifier?`

</td>
<td>

[`EIObject`](EIObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-moodcode"></a> `MoodCode?`

</td>
<td>

[`CNEObject`](CNEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-needshumanreview"></a> `NeedsHumanReview?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-numberofrefills"></a> `NumberOfRefills?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-orderingprovidersdeanumber"></a> `OrderingProviderSDEANumber?`

</td>
<td>

([`CNObject`](CNObject.md) \| [`XCNObject`](XCNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-pharmacisttreatmentsuppliersverifierid"></a> `PharmacistTreatmentSupplierSVerifierID?`

</td>
<td>

([`CNObject`](CNObject.md) \| [`XCNObject`](XCNObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-pharmacyordertype"></a> `PharmacyOrderType?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-pharmacyphonenumber"></a> `PharmacyPhoneNumber?`

</td>
<td>

[`XTNObject`](XTNObject.md)[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-providersadministrationinstructions"></a> `ProviderSAdministrationInstructions?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-providerspharmacytreatmentinstructions"></a> `ProviderSPharmacyTreatmentInstructions?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requesteddispenseamount"></a> `RequestedDispenseAmount?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requesteddispensecode"></a> `RequestedDispenseCode?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requesteddispenseunits"></a> `RequestedDispenseUnits?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requesteddosageform"></a> `RequestedDosageForm?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requesteddrugstrengthvolume"></a> `RequestedDrugStrengthVolume?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requesteddrugstrengthvolumeunits"></a> `RequestedDrugStrengthVolumeUnits?`

</td>
<td>

[`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgiveamountmaximum"></a> `RequestedGiveAmountMaximum?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgiveamountminimum"></a> `RequestedGiveAmountMinimum?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgivecode"></a> `RequestedGiveCode?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgiveper"></a> `RequestedGivePer?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgiverateamount"></a> `RequestedGiveRateAmount?`

</td>
<td>

`string` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgiverateunits"></a> `RequestedGiveRateUnits?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgivestrength"></a> `RequestedGiveStrength?`

</td>
<td>

`string` \| `number` \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgivestrengthunits"></a> `RequestedGiveStrengthUnits?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-requestedgiveunits"></a> `RequestedGiveUnits?`

</td>
<td>

[`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-segmentinstanceidentifier"></a> `SegmentInstanceIdentifier?`

</td>
<td>

[`EIObject`](EIObject.md) \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-supplementarycode"></a> `SupplementaryCode?`

</td>
<td>

([`CEObject`](CEObject.md) \| [`CWEObject`](CWEObject.md))[] \| `null`

</td>
</tr>
<tr>
<td>

<a id="property-totaldailydose"></a> `TotalDailyDose?`

</td>
<td>

[`CQObject`](CQObject.md) \| `null`

</td>
</tr>
</tbody>
</table>
