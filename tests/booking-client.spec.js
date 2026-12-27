
import { test, expect } from '../fixtures/api.fixture.js';

test('Create, retrieve, update and delete a booking', async ({
    request,
    bookingClient
}) => {

    const bookingData = {
        firstname: 'Wasim',
        lastname: 'Khan',
        totalprice: 1500,
        depositpaid: true,
        bookingdates: {
            checkin: '2027-01-10',
            checkout: '2027-01-15'
        },
        additionalneeds: 'Breakfast'
    };

    let bookingId;

    try {
        // CREATE
        await test.step('Create booking', async () => {
            const response = await request.post('/booking', {
                data: bookingData
            });

            expect(response.status()).toBe(200);

            const result = await response.json();
            bookingId = result.bookingid;

            expect(bookingId).toBeTruthy();
        });

        // RETRIEVE
        await test.step('Retrieve booking', async () => {
            const response = await bookingClient.getBooking(bookingId);

            expect(response.status()).toBe(200);

            const result = await response.json();

            expect(result.firstname).toBe('Wasim');
            expect(result.lastname).toBe('Khan');
        });

        // UPDATE
        await test.step('Update booking', async () => {
            const updatedData = {
                ...bookingData,
                firstname: 'Wasim Updated'
            };

            const response = await bookingClient.updateBooking(
                bookingId,
                updatedData
            );

            expect(response.status()).toBe(200);

            const result = await response.json();

            expect(result.firstname).toBe('Wasim Updated');
        });

    } finally {

        // DELETE
        if (bookingId) {
            await test.step('Delete booking', async () => {
                const response = await bookingClient.deleteBooking(bookingId);

                expect(response.status()).toBe(201);
            });
        }
    }
});
