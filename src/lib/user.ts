
import { prisma } from "./prisma";
import bcrypt from "bcryptjs";

export const getUserFromDb = async (email: string, pw: string) => {
    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    });
    if (!user) return null;

    if (!user.password) return null;
    const isPasswordValid = await bcrypt.compare(pw, user.password);
    if (!isPasswordValid) return null;

    return user
}

export const getUserByEmail = async (email: string) => {
    const user = await prisma.user.findUnique({
        where: {
            email: email
        }
    });

    if (!user) return null;
    return user;
}

export const createUser = async (email: string, pw: string) => {
    const hashedPassword = await bcrypt.hash(pw, 10);
    const user = await prisma.user.create({
        data: {
            email: email,
            password: hashedPassword
        }
    });
    return user;
}