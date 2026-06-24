import { Role } from "../../../generated/prisma/enums";

export interface registerUser {
    name: string
    email : string
    password : string
    profilePhoto : string
}
