import { test, expect } from '../fixtures/api.fixture.js';
import { readJSON } from '../utils/dataReader.js';

const bookingData = JSON.parse(
    await (await import('node:fs/promises')).readFile(
        new URL('../test-data/bookingData.json', import.meta.url),
        'utf-8'
    )
);

for (const data of bookingData) {

    test(`Create booking for ${data.firstname}`, async ({ request, bookingClient }) => {

        const createResponse = await request.post('/booking', {
            data
        });

        expect(createResponse.status()).toBe(200);

        const createdBooking = await createResponse.json();
        const bookingId = createdBooking.bookingid;

        expect(bookingId).toBeTruthy();

        try {
            const getResponse = await bookingClient.getBooking(bookingId);

            expect(getResponse.status()).toBe(200);

            const responseBody = await getResponse.json();

            expect(responseBody.firstname).toBe(data.firstname);
            expect(responseBody.lastname).toBe(data.lastname);
            expect(responseBody.totalprice).toBe(data.totalprice);

        } finally {
            const deleteResponse = await bookingClient.deleteBooking(bookingId);
            expect(deleteResponse.status()).toBe(201);
        }
    });
}