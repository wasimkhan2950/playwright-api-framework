
import { test as base, expect, request as apiRequest } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { API_BASE_URL } from '../config/config.js';
import { BookingClient } from '../clients/bookingClient.js';

const defaultBookingData = {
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

export const test = base.extend({

    authRequest: async ({}, use) => {
        const tokenPath = path.resolve('test-results/.auth/token.json');

        let tokenData;

        try {
            tokenData = JSON.parse(await readFile(tokenPath, 'utf-8'));
        } catch {
            throw new Error('Authentication token not found. Check global setup.');
        }

        if (!tokenData.token) {
            throw new Error('Invalid authentication token.');
        }

        const apiContext = await apiRequest.newContext({
            baseURL: API_BASE_URL,
            extraHTTPHeaders: {
                Accept: 'application/json',
                Cookie: `token=${tokenData.token}`
            }
        });

        try {
            await use(apiContext);
        } finally {
            await apiContext.dispose();
        }
    },

    bookingClient: async ({ authRequest }, use) => {
        const client = new BookingClient(authRequest);
        await use(client);
    },

    booking: async ({ bookingClient }, use) => {
        const response = await bookingClient.createBooking(defaultBookingData);

        if (response.status() !== 200) {
            throw new Error(`Booking creation failed: ${response.status()}`);
        }

        const result = await response.json();
        const bookingId = result.bookingid;

        if (!bookingId) {
            throw new Error('Booking ID missing from creation response.');
        }

        try {
            await use({
                id: bookingId,
                data: defaultBookingData
            });
        } finally {
            const deleteResponse = await bookingClient.deleteBooking(bookingId);

            if (![201, 404].includes(deleteResponse.status())) {
                throw new Error(
                    `Booking cleanup failed. ID: ${bookingId}, Status: ${deleteResponse.status()}`
                );
            }

            console.log(`Booking cleanup completed. ID: ${bookingId}`);
        }
    }
});

export { expect };
