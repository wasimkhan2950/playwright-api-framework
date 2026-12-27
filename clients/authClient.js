export class AuthClient {
    constructor(api, username, password) {
        this.api = api;
        this.username = username;
        this.password = password;
    }

    async createToken() {
        const response = await this.api.post('/auth', {
            data: {
                username: this.username,
                password: this.password
            }
        });

        const responseBody = await response.json();

        if (!response.ok() || !responseBody.token) {
            throw new Error(
                `Authentication failed: ${JSON.stringify(responseBody)}`
            );
        }

        return responseBody.token;
    }
}