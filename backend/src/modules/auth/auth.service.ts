import argon2 from "argon2";
import { prisma } from "../../db/prisma.js";

export async function registerUser(email: string, password: string) {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    const err = new Error("EMAIL_ALREADY_EXISTS");
    // @ts-expect-error - custom
    err.statusCode = 409;
    throw err;
  }

  const passwordHash = await argon2.hash(password);

  const user = await prisma.user.create({
    data: { email, passwordHash },
    select: { id: true, email: true, createdAt: true }
  });

  return user;
}

export async function validateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return null;

  const ok = await argon2.verify(user.passwordHash, password);
  if (!ok) return null;

  return { id: user.id, email: user.email };
}
