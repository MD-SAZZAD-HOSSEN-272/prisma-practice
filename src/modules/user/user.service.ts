import { error } from "node:console"
import { prisma } from "../../lib/prisma"
import { registerUser } from "./user.interface"
import bcrypt from "bcryptjs"
import { config } from "../../config"

const createUserIntoDB = async(payload : registerUser) => {
    const {name, email, password, profilePhoto} = payload

    console.log(name, email, password, profilePhoto)

    const isExistUser = await prisma.user.findUnique({
        where : {email}
    })

    if(isExistUser){
        throw new Error('User with this email already exist')
    }

    const hasingPassword = await bcrypt.hash(password, Number(config.bcrypt_salt_rounds))

    const newUser = await prisma.user.create({
        data : {
            name,
            email,
            password : hasingPassword
        }
    })

    await prisma.profile.create({
        data : {
            userId: newUser.id,
            profilePhoto
        }
    })

    const user = await prisma.user.findUnique({
        where : {
            id: newUser.id,
            email : newUser.email || email
        },
        include : {
            profile : true
        }
    })

    return user
}

const getMeFromDB = async (userId : string) => {
    console.log(userId)
    const user = await prisma.user.findUnique({
        where : {
            id : userId
        },
        omit : {
            password : true
        },
        include : {
            profile : true
        }
    })  

    return user
}

export const userService = {
    createUserIntoDB,
    getMeFromDB
}