import bcrypt from "bcryptjs"
import { prisma } from "../../lib/prisma"
import { ILogin } from "./login.interface"
import { SignOptions }  from "jsonwebtoken"
import { config } from "../../config"
import { jwtToken } from "../../utils/jwtCreateToken"



const userLgoin = async(payload : ILogin) => {

    const isUserExist = await prisma.user.findUniqueOrThrow({
        where : {email : payload.email}
    })

    const isPasswordMatch = await bcrypt.compare(payload.password, isUserExist.password)

    if(!isPasswordMatch){
        throw new Error('Invalid Passowrd')
    }

    const jwtPayload = {
        email : isUserExist.email,
        name : isUserExist.name,
        role : isUserExist.role,
        id : isUserExist.id
    }

    const accessToken = jwtToken.jwtTokenCreate(jwtPayload, config.jwt_access_secret, config.jwt_access_expire as SignOptions)
    const refreshToken = jwtToken.jwtTokenCreate(jwtPayload, config.jwt_refresh_secret, config.jwt_refresh_expire as SignOptions)

    return {
        accessToken,
        refreshToken
    }


}


export const loginService = {
    userLgoin
}