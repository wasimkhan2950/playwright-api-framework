export class BaseClient {
    constructor(api) {
        this.api = api;
    }

    async get(endpoint, options = {}) {
        return this.api.get(endpoint, options);
    }

    async post(endpoint, options = {}) {
        return this.api.post(endpoint, options);
    }

    async put(endpoint, options = {}) {
        return this.api.put(endpoint, options);
    }

    async patch(endpoint, options = {}) {
        return this.api.patch(endpoint, options);
    }

    async delete(endpoint, options = {}) {
        return this.api.delete(endpoint, options);
    }
}