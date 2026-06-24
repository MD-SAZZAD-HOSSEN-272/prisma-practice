import { NextFunction, Request, Response } from "express";
import { asyncFunction } from "../../utils/asyncFunction";
import { loginService } from "./login.service";
import { sendResponse } from "../../utils/sendResponse";
import  httpStatus  from "http-status";


const loginUser = asyncFunction( async(req : Request, res : Response, next : NextFunction) => {
    const payLoad = req.body;
    const result = await loginService.userLgoin(payLoad)

    sendResponse(res, {
        success : true,
        statusCode : httpStatus.OK,
        message : 'user login successfully',
        data : result
    })
}) 

export const loginController = {
    loginUser
}