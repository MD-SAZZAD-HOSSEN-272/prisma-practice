import express, { Application } from 'express';
import cors from "cors"
import { config } from './config';
import cookieParser from "cookie-parser"
import { userRoute } from './modules/user/user.route';
import { loginRoute } from './modules/login/login.route';

const app : Application = express();

app.use(express.json())
app.use(cors(
    {
        origin: config.app_url,
        credentials: true
    }
))
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.use('/api/users', userRoute)
app.use('/api/auth', loginRoute)






export default app;