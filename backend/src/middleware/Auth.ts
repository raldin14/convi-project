import { RequestHandler } from "express";
import jwt from 'jsonwebtoken';
import { ErrorWithStatus } from "./ErrorHandler";
import { Token } from "../utils/types/Token";


export const auth: RequestHandler = (req, res, next) =>{
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];

    if(!token) throw new ErrorWithStatus('Token required',401);

    try {
        if(!process.env.JWT_SECRET) throw new ErrorWithStatus('Secret not found',401);

        const decoded = jwt.verify(token, process.env.JWT_SECRET) as Token;
        req.user = decoded;
        next();
    } catch (error) {
        next(error);
    }
}