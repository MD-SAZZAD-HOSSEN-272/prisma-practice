import app from "./app";
import { config } from "./config";
import { prisma } from "./lib/prisma";
const PORT = config.port
const main = () => {
    try {
        app.listen(PORT, () => {
            prisma.$connect()
            console.log('Connected to the database');
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Error starting the server:', error);
        prisma.$disconnect();
        process.exit(1);
    }
}

main();