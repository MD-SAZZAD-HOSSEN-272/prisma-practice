import { Router } from "express";
import { loginController } from "./login.controller";

const route = Router()

route.post('/login', loginController.loginUser)

export const loginRoute = route