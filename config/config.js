import dotenv from 'dotenv';

const environment = process.env.TEST_ENV || 'qa';

dotenv.config({
    path: `.env.${environment}`,
    override: true
});

export const API_BASE_URL =
    process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com';

export const API_USERNAME = process.env.API_USERNAME;
export const API_PASSWORD = process.env.API_PASSWORD;

if (!API_USERNAME || !API_PASSWORD) {
    throw new Error(`API credentials missing for environment: ${environment}`);
}