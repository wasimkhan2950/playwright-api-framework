import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

export function validateSchema(data, schemaFile) {
    const schemaPath = path.resolve('schemas', schemaFile);
    const schema = JSON.parse(readFileSync(schemaPath, 'utf-8'));

    const validate = ajv.compile(schema);
    const isValid = validate(data);

    if (!isValid) {
        throw new Error(
            `Schema validation failed:\n${ajv.errorsText(validate.errors)}`
        );
    }

    return true;
}