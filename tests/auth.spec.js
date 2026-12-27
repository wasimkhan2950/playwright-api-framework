import { test, expect } from '@playwright/test';
import { API_USERNAME, API_PASSWORD } from '../config/config.js';
import { AuthClient } from '../clients/authClient.js';

test('Verify API authentication', async ({ request }) => {

    const authClient = new AuthClient(
        request,
        API_USERNAME,
        API_PASSWORD
    );

    const token = await authClient.createToken();

    expect(token).toBeTruthy();
    expect(typeof token).toBe('string');

    console.log('Authentication successful.');
});