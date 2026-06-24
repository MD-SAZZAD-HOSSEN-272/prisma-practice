import { NextFunction, Request, RequestHandler, response, Response } from "express";
import { userService } from "./user.service";
import  httpStatus  from "http-status";
import { asyncFunction } from "../../utils/asyncFunction";
import { sendResponse } from "../../utils/sendResponse";
import { jwtToken } from "../../utils/jwtCreateToken";
import { config } from "../../config";
import { data } from "autoprefixer";

const createUser = asyncFunction(async(req: Request, res : Response, next : NextFunction) => {
    const payload = req.body;
        const result = await userService.createUserIntoDB(payload)


        sendResponse(res, {
            success: true,
            statusCode: httpStatus.CREATED,
            message : 'User Registered successfully',
            data : result
        })
})

const getMe = asyncFunction(async(req: Request, res : Response, next : NextFunction) => {
    
    const user = req.user?.id

    const result = await userService.getMeFromDB(user as string)

    sendResponse(res, {
        success : true,
        message : 'login user seccessfully',
        statusCode : httpStatus.OK,
        data : result
    })
})


export const userController = {
    createUser,
    getMe
}