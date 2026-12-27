import { readFile } from 'node:fs/promises';
import { parse } from 'csv-parse/sync';

export async function readJSON(filePath) {
    const data = await readFile(filePath, 'utf-8');
    return JSON.parse(data);
}

export async function readCSV(filePath) {
    const data = await readFile(filePath, 'utf-8');

    const records = parse(data, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    });

    return records.map(record => ({
        firstname: record.firstname,
        lastname: record.lastname,
        totalprice: Number(record.totalprice),
        depositpaid: record.depositpaid.toLowerCase() === 'true',
        bookingdates: {
            checkin: record.checkin,
            checkout: record.checkout
        },
        additionalneeds: record.additionalneeds
    }));
}