[**node-hl7v2**](../../../../README.md)

***

[node-hl7v2](../../../../README.md) / [hl7v2-net](../../../README.md) / [HL7Socket](../README.md) / Options

# Options

The options of an `HL7Socket`.

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-defaultcharset"></a> `defaultCharset?`

</td>
<td>

`string`

</td>
<td>

The character set used when MSH-18 is empty on a received message, or
names one this library does not know: an HL7 table 0211 value or an
iconv-lite encoding name. Default: UTF-8, which reads ASCII as well.

</td>
</tr>
<tr>
<td>

<a id="property-keepalive"></a> `keepAlive?`

</td>
<td>

`boolean`

</td>
<td>

Stored by `setKeepAlive()`. The constructor does not apply it.

</td>
</tr>
<tr>
<td>

<a id="property-keepaliveinitialdelay"></a> `keepAliveInitialDelay?`

</td>
<td>

`number`

</td>
<td>

Stored by `setKeepAlive()`.

</td>
</tr>
<tr>
<td>

<a id="property-maxbuffersize"></a> `maxBufferSize?`

</td>
<td>

`number`

</td>
<td>

The largest frame, in bytes. A larger frame is dropped (not parsed),
the stream stops framing, since it cannot find the next frame after
it, and the socket emits `error` ("Max buffer size exceeded") and is
destroyed.

</td>
</tr>
<tr>
<td>

<a id="property-parsestrict"></a> `parseStrict?`

</td>
<td>

`boolean`

</td>
<td>

Parse received messages and batches in strict mode.

</td>
</tr>
<tr>
<td>

<a id="property-responsetimeout"></a> `responseTimeout?`

</td>
<td>

`number`

</td>
<td>

The initial `responseTimeout`, in milliseconds.

</td>
</tr>
</tbody>
</table>
