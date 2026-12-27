import { request } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { API_BASE_URL, API_USERNAME, API_PASSWORD } from './config/config.js';
import { AuthClient } from './clients/authClient.js';

export default async function globalSetup() {
    const api = await request.newContext({
        baseURL: API_BASE_URL,
        extraHTTPHeaders: {
            Accept: 'application/json'
        }
    });

    try {
        const authClient = new AuthClient(
            api,
            API_USERNAME,
            API_PASSWORD
        );

        const token = await authClient.createToken();

        const authDirectory = path.resolve('test-results/.auth');
        await mkdir(authDirectory, { recursive: true });

        await writeFile(
            path.join(authDirectory, 'token.json'),
            JSON.stringify({ token }, null, 2)
        );

        console.log('Authentication token generated successfully.');
    } finally {
        await api.dispose();
    }
}