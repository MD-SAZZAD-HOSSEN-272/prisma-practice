import { NextFunction, Request, Response } from "express";
import { asyncFunction } from "../../utils/asyncFunction";
import { loginService } from "./login.service";
import { sendResponse } from "../../utils/sendResponse";
import  httpStatus  from "http-status";


const loginUser = asyncFunction( async(req : Request, res : Response, next : NextFunction) => {
    const payLoad = req.body;
    const {accessToken, refreshToken} = await loginService.userLgoin(payLoad)

    res.cookie('accessToken', accessToken, {
        httpOnly : true,
        secure : false,
        sameSite : 'none',
        maxAge : 1000 * 60 * 60 * 24 //1 day
    })

    res.cookie('refreshToken', refreshToken, {
        sameSite : 'none',
        httpOnly : true,
        secure : false,
        maxAge : 1000 * 60 * 60 * 24 * 7 //1 day
    })

    sendResponse(res, {
        success : true,
        statusCode : httpStatus.OK,
        message : 'user login successfully',
        data : {accessToken, refreshToken}
    })
}) 

export const loginController = {
    loginUser
}