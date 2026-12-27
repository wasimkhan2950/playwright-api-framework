import { expect } from '@playwright/test';

export function expectStatus(response, expectedStatus) {
    expect(response.status()).toBe(expectedStatus);
}

export function expectJSONResponse(response) {
    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('application/json');
}

export async function measureResponseTime(requestFunction, maxTime = 3000) {
    const startTime = performance.now();

    const response = await requestFunction();

    const elapsedTime = performance.now() - startTime;

    expect(elapsedTime).toBeLessThanOrEqual(maxTime);

    return {
        response,
        elapsedTime
    };
}