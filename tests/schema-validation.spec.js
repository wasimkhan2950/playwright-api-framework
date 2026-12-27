import { test, expect } from '../fixtures/api.fixture.js';
import { validateSchema } from '../utils/schemaValidator.js';
import { BookingModel } from '../models/booking.model.js';

test('Validate booking response against JSON schema', async ({ request }) => {

    const bookingData = new BookingModel().toJSON();

    const response = await request.post('/booking', {
        data: bookingData
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(
        validateSchema(responseBody.booking, 'booking.schema.json')
    ).toBe(true);

    console.log('Booking JSON schema validation passed.');
});