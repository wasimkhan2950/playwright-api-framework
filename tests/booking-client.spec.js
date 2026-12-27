import { test, expect } from '../fixtures/api.fixture.js';

test('Retrieve and update a booking', async ({ booking, bookingClient }) => {

    await test.step('Retrieve booking', async () => {
        const response = await bookingClient.getBooking(booking.id);

        expect(response.status()).toBe(200);

        const result = await response.json();

        expect(result.firstname).toBe(booking.data.firstname);
        expect(result.lastname).toBe(booking.data.lastname);
    });

    await test.step('Update booking', async () => {
        const updatedData = {
            ...booking.data,
            firstname: 'Wasim Updated'
        };

        const response = await bookingClient.updateBooking(
            booking.id,
            updatedData
        );

        expect(response.status()).toBe(200);

        const result = await response.json();

        expect(result.firstname).toBe('Wasim Updated');
    });

});