import crypto from 'crypto';

export const generateUserData = () => {
    return {
        userName: `user_${crypto.randomBytes(4).toString('hex')}`,
        password: `Test1!_${crypto.randomBytes(4).toString('hex')}`
    };
};