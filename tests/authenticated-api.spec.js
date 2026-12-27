import { test, expect } from '../fixtures/api.fixture.js';

test('Verify authenticated booking update', async ({ request, authRequest }) => {

    const createResponse = await request.post('/booking', {
        data: {
            firstname: 'Wasim',
            lastname: 'Khan',
            totalprice: 1500,
            depositpaid: true,
            bookingdates: {
                checkin: '2027-01-10',
                checkout: '2027-01-15'
            },
            additionalneeds: 'Breakfast'
        }
    });

    expect(createResponse.status()).toBe(200);

    const booking = await createResponse.json();
    const bookingId = booking.bookingid;

    try {
        const updateResponse = await authRequest.patch(
            `/booking/${bookingId}`,
            {
                data: {
                    firstname: 'Wasim Updated'
                }
            }
        );

        expect(updateResponse.status()).toBe(200);

        const updatedBooking = await updateResponse.json();

        expect(updatedBooking.firstname).toBe('Wasim Updated');

        console.log('Authenticated update successful. Booking ID:', bookingId);

    } finally {
        await authRequest.delete(`/booking/${bookingId}`);
    }
});