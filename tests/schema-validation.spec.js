import { test, expect } from '../fixtures/api.fixture.js';
import { validateSchema } from '../utils/schemaValidator.js';

test('Validate booking response against JSON schema', async ({ booking, bookingClient }) => {

    const response = await bookingClient.getBooking(booking.id);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(
        validateSchema(responseBody, 'booking.schema.json')
    ).toBe(true);

    console.log('Booking JSON schema validation passed.');

});