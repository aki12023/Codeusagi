import { PrismaClient } from "./generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg";

// 👉 Ye adapter PostgreSQL (Neon databse connect karne ke liye hai)
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL // 👉 .env se DB URL le raha hai
})

// 👉 Ye function ek naya Prisma client banata hai
const prismaClientSingelton = () => {
    return new PrismaClient({ adapter })
}

// 👉 Global object ko extend kar rahe hain taki prisma ko store kar sake
declare const globalThis: {
    prismaGlobal: ReturnType<typeof prismaClientSingelton>;
} & typeof global;

// 👉 Agar already prisma bana hua hai to use karo, warna naya banao
const prisma = globalThis.prismaGlobal || prismaClientSingelton();

// 👉 Dev mode me prisma ko global me store karo (hot reload issue fix)
if (process.env.NODE_ENV !== "production") {
    globalThis.prismaGlobal = prisma;
}

// 👉 Isko export kar rahe hain taki poore app me use ho sake
export default prisma;