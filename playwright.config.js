import { defineConfig } from '@playwright/test';
import { API_BASE_URL } from './config/config.js';

export default defineConfig({
    testDir: './tests',

    fullyParallel: true,

    forbidOnly: Boolean(process.env.CI),

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 2 : undefined,

    globalSetup: './global-setup.js',

    reporter: [
        ['list'],
        ['allure-playwright'],
        ['html', { open: 'never' }]
    ],

    use: {
        baseURL: API_BASE_URL,

        extraHTTPHeaders: {
            Accept: 'application/json'
        }
    },

    timeout: 30000,

    expect: {
        timeout: 5000
    }
});