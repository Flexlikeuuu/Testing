import { test, expect, request } from '@playwright/test';
import { AccountController } from '../src/api/accountController';
import { generateUserData } from '../src/utils/dataGenerateUtils';
import { BooksController } from '../src/api/booksController';
import { BooksCredentials } from '../src/models/book';

test.describe('Authorization', () => {
    let userId: string | undefined;
    let userToken: string | undefined;

    test('TestCase 1: User auth', async ({ request }) => { 
        const accountApi = new AccountController(request);
        const userData = generateUserData();

        const createUserResponse = await accountApi.createUser(userData);
        userId = createUserResponse.body?.userID; 
        expect(createUserResponse.status).toBe(201);
        expect(createUserResponse.body?.username).toBe(userData.userName);

        const generateTokenResponse = await accountApi.generateToken(userData);
        userToken = generateTokenResponse.body?.token;
        expect(generateTokenResponse.status).toBe(200);
        expect(generateTokenResponse.body?.status).toBe('Success');
        expect(generateTokenResponse.body?.result).toBe('User authorized successfully.');

        const authorizeResponse = await accountApi.authorizeUser(userData);
        expect(authorizeResponse.status).toBe(200);
        expect(authorizeResponse.body).toBe(true); 
    });

    test.afterEach(async ({ request }) => {
        if (!userId || !userToken) return;

        const accountApi = new AccountController(request);
        
        await expect.poll(async () => {
            const status = await accountApi.deleteUser(userId!, userToken!);
            return status;
        }, {
            message: `Пользователь ${userId} не был удален`,
            timeout: 10000
        }).toBe(200); 
    });
});

test.describe('Book', () => {
  let userId: string | undefined;
  let userToken: string | undefined;
  test.beforeEach(async ({request}) => {
        const accountApi = new AccountController(request);
        const userData = generateUserData();

        const createUserResponse = await accountApi.createUser(userData);
        userId = createUserResponse.body?.userID; 
        expect(createUserResponse.status).toBe(201);
        expect(createUserResponse.body?.username).toBe(userData.userName);

        const generateTokenResponse = await accountApi.generateToken(userData);
        userToken = generateTokenResponse.body?.token;
        expect(generateTokenResponse.status).toBe(200);
        expect(generateTokenResponse.body?.status).toBe('Success');
        expect(generateTokenResponse.body?.result).toBe('User authorized successfully.');

        const authorizeResponse = await accountApi.authorizeUser(userData);
        expect(authorizeResponse.status).toBe(200);
        expect(authorizeResponse.body).toBe(true); 

  });

  test('TestCase 2: Add a book', async ({request}) => {
    const accountAPI = new AccountController(request);
    const getResponse = await accountAPI.getUser(userId!, userToken!);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body?.books.length).toBe(0);

    const booksAPI = new BooksController(request);
    const getBooksResponse = await booksAPI.getBooks();
    expect(getBooksResponse.status).toBe(200);
    expect(getBooksResponse.body?.books.length).toBeGreaterThan(0);

    const firstBookIsbn = getBooksResponse.body?.books[0].isbn;
    const bookData: BooksCredentials = {
        userId: userId!,
        collectionOfIsbns: [
            { isbn: firstBookIsbn }
        ]
    };
    const addBooksResponse = await booksAPI.addBookToCollection(bookData, userToken!);
    expect(addBooksResponse.status).toBe(201);
    expect(addBooksResponse.headers['content-type']).toContain('application/json'); 
    
    const getUserResponse = await accountAPI.getUser(userId!, userToken!);
    expect(getUserResponse.status).toBe(200);
    expect(getUserResponse.body?.books.length).toBe(1);
    expect(getUserResponse.body?.books[0].isbn).toBe(firstBookIsbn);
  });

  test('Replace a book', async ({ request }) => {
    const bookAPI = new BooksController(request);
    const getBookResponse = await bookAPI.getBooks();
    expect(getBookResponse.status).toBe(200);

    const firstBookIsbn = getBookResponse.body?.books[0].isbn;
    const secondBookIsbn = getBookResponse.body?.books[1].isbn;

    let bookData: BooksCredentials = {
        userId: userId!,
        collectionOfIsbns: [{ isbn: firstBookIsbn }]
    };
    let addBookResponse = await bookAPI.addBookToCollection(bookData, userToken!);
    expect(addBookResponse.status).toBe(201); 

    const accountAPI = new AccountController(request);
    let getUserResponse = await accountAPI.getUser(userId!, userToken!);
    expect(getUserResponse.status).toBe(200);
    expect(getUserResponse.body?.books.length).toBe(1);
    expect(getUserResponse.body?.books[0].isbn).toBe(firstBookIsbn);

    const putResponse = await bookAPI.replaceBook(firstBookIsbn, secondBookIsbn, userId!, userToken!);
    
    expect(putResponse.status).toBe(200); 

    getUserResponse = await accountAPI.getUser(userId!, userToken!);
    expect(getUserResponse.status).toBe(200);
    
    expect(getUserResponse.body?.books.length).toBe(1);
    expect(getUserResponse.body?.books[0].isbn).toBe(secondBookIsbn); 
});

  test.afterEach(async ({ request }) => {
        if (!userId || !userToken) return;

        const accountApi = new AccountController(request);
        
        await expect.poll(async () => {
            const status = await accountApi.deleteUser(userId!, userToken!);
            return status;
        }, {
            message: `Пользователь ${userId} не был удален`,
            timeout: 10000
        }).toBe(200); 
    });
  
});