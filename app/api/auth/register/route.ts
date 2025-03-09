import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db";

export async function POST(req: Request) {
  try {
    console.log("Начало обработки запроса регистрации");
    const body = await req.json();
    const { name, email, password, phone } = body;

    console.log("Данные для регистрации:", { name, email, phone });

    // Validate required fields
    if (!name || !email || !password || !phone) {
      console.log("Отсутствуют обязательные поля:", {
        name: !!name,
        email: !!email,
        password: !!password,
        phone: !!phone
      });
      return new NextResponse("Не все обязательные поля заполнены", { status: 400 });
    }

    // Check if user already exists
    console.log("Проверка существующего пользователя...");
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      console.log("Пользователь уже существует:", email);
      return new NextResponse("Пользователь с таким email уже существует", { status: 400 });
    }

    // Hash password
    console.log("Хеширование пароля...");
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    console.log("Создание пользователя...");
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
      }
    });

    console.log("Пользователь успешно создан:", { id: user.id, email: user.email });

    return NextResponse.json(
      { user: { ...user, password: undefined } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Детальная ошибка при регистрации:", error);
    return new NextResponse(
      "Ошибка при регистрации",
      { status: 500 }
    );
  }
} 