import { test, expect } from '../../fixtures/api.fixture.js';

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

test('Reject booking deletion without authentication', async ({ request, booking }) => {

    const deleteResponse = await request.delete(
        `/booking/${booking.id}`
    );

    expect(deleteResponse.status()).toBe(403);

});