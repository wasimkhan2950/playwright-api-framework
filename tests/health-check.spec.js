import { test, expect } from '@playwright/test';
import {
    expectStatus,
    expectJSONResponse
} from '../utils/apiAssertions.js';

test('Verify Restful Booker API health', async ({ request }) => {

    const response = await request.get('/booking');

    await expectStatus(response, 200);
    await expectJSONResponse(response);

    const responseBody = await response.json();

    expect(Array.isArray(responseBody)).toBeTruthy();

    console.log('API health check passed.');
    console.log('Total bookings:', responseBody.length);

});