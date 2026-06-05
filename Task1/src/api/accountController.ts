import { APIRequestContext } from "@playwright/test";
import { TokenResponse, UserCreateResponse, UserCredentials } from "../models/account";
import { baseURL } from "../models/baseURL";

export class AccountController {
    constructor(private request: APIRequestContext) {}

    async createUser(credentials: UserCredentials) {
        const response = await this.request.post(`${baseURL}/Account/v1/User`, {
            data: credentials,
            headers: { 'Accept': 'application/json' }
        });

        const status = response.status();

        const body = (status === 201)
            ? await response.json() as UserCreateResponse 
            : null;

        return { status, body };
    }

    async generateToken(credentials: UserCredentials) {
        const response = await this.request.post(`${baseURL}/Account/v1/GenerateToken`, {
            data: credentials,
            headers: { 'Accept': 'application/json' }
        });

        const status = response.status();
        const contentType = response.headers()['content-type'];

        const body = (status === 200) && contentType?.includes('application/json')
            ? await response.json() as TokenResponse 
            : null;

        return { status, body };
    }

    async authorizeUser(credentials: UserCredentials) {
        const response = await this.request.post(`${baseURL}/Account/v1/Authorized`, {
            data: credentials,
            headers: { 'Accept': 'application/json' }
        });

        const status = response.status();

        const body = (status === 200)
            ? await response.json() as boolean 
            : null;

        return { status, body };
    }

    async deleteUser(id: string, token: string) {
        const response = await this.request.delete(`${baseURL}/Account/v1/User/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });
        return response.status();
    };

    async getUser(id: string, token: string) {
        const response = await this.request.get(`${baseURL}/Account/v1/User/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const status = response.status();
        const body = (status == 200) ? await response.json() as UserCreateResponse : null;
        
        return { status, body };
    };

}
