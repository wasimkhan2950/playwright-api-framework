import { test as base, expect, request as apiRequest } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { API_BASE_URL } from '../config/config.js';
import { BookingClient } from '../clients/bookingClient.js';

export const test = base.extend({
    authRequest: async ({}, use) => {
        const tokenPath = path.resolve('test-results/.auth/token.json');
        const tokenData = JSON.parse(await readFile(tokenPath, 'utf-8'));

        const apiContext = await apiRequest.newContext({
            baseURL: API_BASE_URL,
            extraHTTPHeaders: {
                Accept: 'application/json',
                Cookie: `token=${tokenData.token}`
            }
        });

        await use(apiContext);
        await apiContext.dispose();
    },

    bookingClient: async ({ authRequest }, use) => {
        const client = new BookingClient(authRequest);
        await use(client);
    }
});

export { expect };