import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.join(process.cwd(), ".env")});

export const config = {
    port : process.env.PORT || 3000,
    databaseUrl : process.env.DATABASE_URL,
    bcrypt_salt_rounds : process.env.BCRYPT_SALT_ROUNDS,
    app_url : process.env.APP_URL,
}