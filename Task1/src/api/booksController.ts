import { APIRequestContext } from "@playwright/test";
import { baseURL } from "../models/baseURL";
import { AddBooksResponse, BooksCredentials, BooksResponse } from "../models/book";

export class BooksController {
    constructor(private request: APIRequestContext) {}

    async getBooks() {
        const response = await this.request.get(`${baseURL}/BookStore/v1/Books`);
        const status = response.status();
        const body = (status == 200) ? await response.json() as BooksResponse : null;

        return { status, body};
    }

    async addBookToCollection(credentials: BooksCredentials, token: string) {
        const response = await this.request.post(`${baseURL}/BookStore/v1/Books`, {
            data: credentials,
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });

        const status = response.status();
        const body = (status == 201) ? await response.json() as AddBooksResponse : null;
        const headers = response.headers();
        return { status, body, headers };
    };

};