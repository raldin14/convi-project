import jwt from 'jsonwebtoken';

export const generageTokens = (payload: object) =>{
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET as string, {expiresIn: '10m'});
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET as string, {expiresIn: '15m'});
    return {accessToken,refreshToken};
}