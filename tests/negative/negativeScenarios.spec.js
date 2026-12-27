import { test, expect } from '@playwright/test';

test('Reject invalid authentication credentials', async ({ request }) => {

    const response = await request.post('/auth', {
        data: {
            username: 'invalid_user',
            password: 'wrong_password'
        }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.reason).toBe('Bad credentials');
});

test('Return 404 for a non-existent booking', async ({ request }) => {

    const response = await request.get('/booking/999999999');

    expect(response.status()).toBe(404);
});

test('Reject booking deletion without authentication', async ({ request }) => {

    // Create a booking first
    const createResponse = await request.post('/booking', {
        data: {
            firstname: 'Negative',
            lastname: 'Test',
            totalprice: 100,
            depositpaid: false,
            bookingdates: {
                checkin: '2027-01-10',
                checkout: '2027-01-15'
            },
            additionalneeds: 'None'
        }
    });

    expect(createResponse.status()).toBe(200);

    const booking = await createResponse.json();

    // Attempt deletion without an authentication token
    const deleteResponse = await request.delete(
        `/booking/${booking.bookingid}`
    );

    expect(deleteResponse.status()).toBe(403);
});