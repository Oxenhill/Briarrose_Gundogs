import { BOOKING_URL } from './booking'

/**
 * Questions go through the Briarrose-branded Ask page in the Dog Smart
 * booking app instead of a public email address, phone number or contact
 * form. It answers routine gundog questions straight away from live booking
 * data and hands anything else to Oliver.
 */
export const ASK_URL = `${BOOKING_URL}/ask/briarrose`
