import { test, expect } from '../fixtures/api.fixture.js';
import { readCSV } from '../utils/dataReader.js';

const bookingData = await readCSV('test-data/bookingData.csv');

for (const data of bookingData) {

    test(`Create booking for ${data.firstname} from CSV`, async ({
        bookingClient
    }) => {

        const createResponse = await bookingClient.createBooking(data);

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
            expect(responseBody.depositpaid).toBe(data.depositpaid);

        } finally {
            const deleteResponse =
                await bookingClient.deleteBooking(bookingId);

            expect(deleteResponse.status()).toBe(201);
        }
    });
}