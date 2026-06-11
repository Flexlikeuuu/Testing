import crypto from 'crypto';

export function generateRandomString(): string {
    return crypto.randomUUID();
}