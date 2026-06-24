import { NextFunction, Request, RequestHandler, Response } from "express"
import  httpStatus  from "http-status"

export const asyncFunction = (fnc : RequestHandler) => {
    return async (req : Request, res : Response, next: NextFunction) => {
        try {
            await fnc(req, res, next)
        } catch (error) {
                console.log(error, 'user not create')
                res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
                success: false,
                statusCode: httpStatus.INTERNAL_SERVER_ERROR,
                message: "Failed to register user",
                error: (error as Error).message
            })
        }
    }
}