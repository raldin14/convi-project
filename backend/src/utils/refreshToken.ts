import { RequestHandler } from "express";
import jwt from 'jsonwebtoken';
import { ErrorWithStatus } from "../middleware/ErrorHandler";
import { generageTokens } from "./generageTokens";
import { Token } from "./types/Token";

export const refreshTokenValidator: RequestHandler =async (req, res, next) => {
    const { refreshToken } = req.body;

    if(!refreshToken) throw new ErrorWithStatus('Refresh token required',401);

    try {
        const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET as string) as Token;
        const newtoken = generageTokens({id: payload._id, email: payload.email, role: payload.role});
        res.json(newtoken);
    } catch (error) {
        next(error);
    }
}