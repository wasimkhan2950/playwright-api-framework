import { test, expect } from '@playwright/test';

test('Verify Restful Booker API is accessible', async ({ request }) => {

    const response = await request.get(
        'https://restful-booker.herokuapp.com/booking'
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(Array.isArray(responseBody)).toBeTruthy();

    console.log('API Status:', response.status());
    console.log('Total bookings:', responseBody.length);

});