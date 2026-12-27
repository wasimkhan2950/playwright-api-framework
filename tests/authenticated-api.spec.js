import { test, expect } from '../fixtures/api.fixture.js';

test('Verify authenticated booking update', async ({ booking, authRequest }) => {

    const updateResponse = await authRequest.patch(
        `/booking/${booking.id}`,
        {
            data: {
                firstname: 'Wasim Updated'
            }
        }
    );

    expect(updateResponse.status()).toBe(200);

    const updatedBooking = await updateResponse.json();

    expect(updatedBooking.firstname).toBe('Wasim Updated');

    console.log('Authenticated update successful. Booking ID:', booking.id);

});