import { Book } from "./book";

export interface UserCredentials {
  userName: string;
  password: string;
}

export interface UserCreateResponse {
  userID: string;
  username: string;
  books: Book[];
}

export interface TokenResponse {
  token: string;
  expires: string;
  status: string;
  result: string;
}
