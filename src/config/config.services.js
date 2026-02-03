import dotenv from 'dotenv';
import path from 'path'
dotenv.config({
    path:path.resolve("src/config/.env")
}) //law .env is in the root directory we won't need this 
console.log(process.env.DB_NAME);
export default { 
    db: {
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT, 
        uri: process.env.DB_URI

    },
    port: {
        port: process.env.DB_PORT 
    }
}
 