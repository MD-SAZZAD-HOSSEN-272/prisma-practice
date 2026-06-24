import jwt, { JwtPayload, SignOptions } from 'jsonwebtoken'

const jwtTokenCreate = (userData : JwtPayload, secrete : string, expireIn : SignOptions) => {
    const token = jwt.sign(userData, secrete, {expiresIn : expireIn} as SignOptions)

    return token
}

const verifyToken = (t : string, secret : string) => {
    try {
        const token = jwt.verify(t, secret)
    return {
        success : true,
        data : token
    }
    } catch (error : any) {
        return {
            success : false,
            error : error.maassage
        }
    }
}

export const jwtToken = {
    jwtTokenCreate,
    verifyToken
}