import { RequestHandler } from "express";
import { StandardResponse } from "../utils/interfaces/StandardResponse";
import { IUser } from "../utils/interfaces/IUser";
import UserModel from "../models/User";
import { ErrorWithStatus } from "../middleware/ErrorHandler";
import { compare, hash } from "bcrypt";
import { generageTokens } from "../utils/generageTokens";
import { IPerson } from "../utils/interfaces/IPerson";

export const get_Users: RequestHandler<unknown, StandardResponse<IUser[]>,unknown,{ page: string; } > =async (req, res, next) =>{
    try {
        const page = +req.query.page || 1
        const users = await UserModel.find({}).skip((page - 1) * 10).limit(10);
        res.json({success: true, data: users});
    } catch (error) {
        next(error);
    }
}

export const signin: RequestHandler<unknown, StandardResponse<{accessToken: string, refreshToken: string }>,IUser,unknown > =async (req, res, next) => {
    try {
        const {email, password } = req.body;
        const user = await UserModel.findOne({email});

        if(!user) throw new ErrorWithStatus("User not found",404);
        
        const fullname = creatPayload(user.person);


        if(!user.isActive) throw new ErrorWithStatus("User is not active", 500);

        if(!password) throw new ErrorWithStatus('Password not found',404);
        
        const match = await compare(password, user.password);
        if(!match) throw new ErrorWithStatus("Passwords do not match",401);

        if(!process.env.JWT_SECRET) throw new ErrorWithStatus("Secret not found",401);
        
        const payload = {
            _id: user._id,
            email: user.email,
            role: user.role,
            fullname
        };
        const {accessToken, refreshToken } = generageTokens(payload);
        res.status(200).json({success: true, data:{accessToken, refreshToken}});
    } catch (error) {
        next(error);
    }
}

const creatPayload = (person: object) =>{
    const obj = person as IPerson;
    return obj.firstname+' '+obj.lastname;
}

export const register: RequestHandler<unknown, StandardResponse<string>, IUser, unknown> = async (req, res, next) =>{
    try {
        const newUser = req.body;

        if(!newUser.password) throw new ErrorWithStatus('Password is required',404);
        const hashedPass = await hash(newUser.password, 10);

        const registered = await UserModel.create({
            ...req.body,
            password: hashedPass
        });

        res.status(201).json({success: true, data: registered._id.toString()});
    } catch (error) {
        next(error);
    }
}

export const deactivate: RequestHandler<{userId: string}, StandardResponse<number>> = async (req, res, next) =>{
    try {
        const {userId} = req.params;
        const deactivated = await UserModel.updateOne({_id: userId},{$set:{isActive: false}});
        res.status(200).json({success: true, data: deactivated.modifiedCount});
    } catch (error) {
        next(error);
    }
}