import { NextFunction, Request, Response, Router } from "express";
import { userController } from "./user.controller";
import { asyncFunction } from "../../utils/asyncFunction";
import { jwtToken } from "../../utils/jwtCreateToken";
import { config } from "../../config";
import { Role } from "../../../generated/prisma/enums";
import { JwtPayload } from "jsonwebtoken";
import { prisma } from "../../lib/prisma";

const route = Router()

declare global {
    namespace Express {
        interface Request {
            user?: {
                email: string;
                name: string;
                id: string;
                role: Role;
            }
        }
    }
}



const verifyUserMIdleware = (...requiredRoles : Role[]) => {
    return asyncFunction(async(req : Request, res : Response, next : NextFunction) => {
        const token = req.cookies.accessToken ? req.cookies.accessToken : req.headers.authorization?.startsWith("Bearer") ? req.headers.authorization.split(" ")[1] : req.headers.authorization

        if(!token){
            throw new Error("You are not logged in. Please log in to access this resource.");
        }


        const verifiedToken = jwtToken.verifyToken(token, config.jwt_access_secret)

        if (!verifiedToken.success) {
            throw new Error(verifiedToken.error);
        }


       const { email, name, id, role } = verifiedToken.data as JwtPayload;

        if(requiredRoles.length && !requiredRoles.includes(role)){
            throw new Error("Forbidden. You don't have permission to access this resource.");
        }

        const user = await prisma.user.findUnique({
            where : {
                email,
                id,
                name,
                role
            }
        })

        if(!user){
            throw new Error("User not found. Please log in again.");
        }

        if(user.activeStatus === "BLOCKED"){
            throw new Error("Your account has been blocked. Please contact support.");
        }

        req.user = {
            email,
            name,
            id,
            role
        }

        next()
        
    })
}



route.post('/register', userController.createUser)
route.get('/me', verifyUserMIdleware(Role.ADMIN, Role.USER), userController.getMe)




export const userRoute = route