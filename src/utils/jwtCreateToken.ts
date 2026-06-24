import jwt, { JwtPayload, SignOptions } from 'jsonwebtoken'

const jwtTokenCreate = (userData : JwtPayload, secrete : string, expireIn : SignOptions) => {
    const token = jwt.sign(userData, secrete, {expiresIn : expireIn} as SignOptions)

    return token
}

export const jwtToken = {
    jwtTokenCreate
}