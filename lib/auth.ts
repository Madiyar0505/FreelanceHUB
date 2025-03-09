import { hash, compare } from 'bcryptjs';
import { sign, verify } from 'jsonwebtoken';
import { User as PrismaUser } from '@prisma/client';
import jwt from "jsonwebtoken";

if (!process.env.JWT_SECRET) {
  throw new Error('Please add your JWT secret key to .env.local');
}

const JWT_SECRET = process.env.JWT_SECRET || "your-super-secret-key-change-this-in-production";

export async function hashPassword(password: string) {
  try {
    console.log('Хеширование пароля...');
    const hashedPassword = await hash(password, 12);
    console.log('Пароль успешно захеширован');
    return hashedPassword;
  } catch (error) {
    console.error('Ошибка при хешировании пароля:', error);
    throw new Error('Ошибка при хешировании пароля');
  }
}

export async function verifyPassword(password: string, hashedPassword: string) {
  try {
    console.log('Проверка пароля...');
    const isValid = await compare(password, hashedPassword);
    console.log('Результат проверки пароля:', isValid);
    return isValid;
  } catch (error) {
    console.error('Ошибка при проверке пароля:', error);
    throw new Error('Ошибка при проверке пароля');
  }
}

interface TokenUser {
  id: string;
  email: string;
  name: string;
}

export function generateToken(user: TokenUser) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name
    },
    JWT_SECRET,
    { expiresIn: "24h" }
  );
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
} 
