import { NextFunction, Request, RequestHandler, response, Response } from "express";
import { userService } from "./user.service";
import  httpStatus  from "http-status";
import { asyncFunction } from "../../utils/asyncFunction";
import { sendResponse } from "../../utils/sendResponse";

const createUser = asyncFunction(async(req: Request, res : Response, next : NextFunction) => {
    const payload = req.body;
        const result = await userService.createUserIntoDB(payload)

        // res.status(httpStatus.CREATED).json({
        //      success: true,
        //     statusCode: httpStatus.CREATED,
        //     message: "User registered successfully",
        //     data: {
        //         result
        //     }
        // })

        sendResponse(res, {
            success: true,
            statusCode: httpStatus.CREATED,
            message : 'User Registered successfully',
            data : result
        })
})

// const createUser = (async(req : Request, res : Response) => {
//     try {
//         const payload = req.body;
//         const result = await userService.createUserIntoDB(payload)

//         res.status(httpStatus.CREATED).json({
//              success: true,
//             statusCode: httpStatus.CREATED,
//             message: "User registered successfully",
//             data: {
//                 result
//             }
//         })
//     } catch (error) {
//         console.log(error, 'user not create')
//         res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
//             success: false,
//             statusCode: httpStatus.INTERNAL_SERVER_ERROR,
//             message: "Failed to register user",
//             error: (error as Error).message
//         })
//     }
// })


export const userController = {
    createUser
}