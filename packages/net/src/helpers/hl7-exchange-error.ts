import type { HL7Message } from 'hl7v2';
import { HL7Error } from 'hl7v2';

/**
 * An error of a message exchange. `HL7Server` answers a message its handlers
 * do not finish within `responseTimeout` with a NAK for
 * `new HL7ExchangeError('Response timeout')`.
 */
export class HL7ExchangeError extends HL7Error {
  /** The request involved. */
  request?: HL7Message;
  /** The response involved. */
  response?: HL7Message;

  /**
   * Creates the error.
   *
   * @param message - The error text.
   * @param args - The `HL7Error` arguments, with the request and response.
   */
  constructor(message: string, args?: HL7ExchangeError.ErrorArgs) {
    super(message, args);
    if (args?.request) this.request = args.request;
    if (args?.response) this.response = args.response;
  }
}

export namespace HL7ExchangeError {
  /** The `HL7Error` arguments, with the request and the response. */
  export interface ErrorArgs extends HL7Error.ErrorArgs {
    /** The request involved. */
    request?: HL7Message;
    /** The response involved. */
    response?: HL7Message;
  }
}
