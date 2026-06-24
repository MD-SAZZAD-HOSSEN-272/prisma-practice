import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")});

export const config = {
    port : process.env.PORT || 3000,
    databaseUrl : process.env.DATABASE_URL,
    bcrypt_salt_rounds : process.env.BCRYPT_SALT_ROUNDS,
    app_url : process.env.APP_URL,
    jwt_access_secret : process.env.JWT_ACCESS_SECRET!,
    jwt_access_expire : process.env.JWT_ACCESS_EXPIRE!,
    jwt_refresh_secret : process.env.JWT_REFRESH_SECRET!,
    jwt_refresh_expire : process.env.JWT_REFRESH_EXPIRE!,
}