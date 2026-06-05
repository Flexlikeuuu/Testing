export interface BooksResponse {
    books:any[]
};

export interface BooksCredentials {
    userId: string;
    collectionOfIsbns: {
        isbn: string;
    }[]; 
}

export interface AddBooksResponse {
    isbn: string
}
