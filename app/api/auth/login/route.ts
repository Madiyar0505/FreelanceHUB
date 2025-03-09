import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db";
import { generateToken } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    // Получаем данные из запроса
    const body = await request.json();
    const { email, password } = body;

    // Ищем пользователя по email
    const user = await prisma.user.findUnique({
      where: { email }
    });

    // Если пользователь не найден
    if (!user) {
      return NextResponse.json(
        { error: "Неверный email или пароль" },
        { status: 401 }
      );
    }

    // Проверяем пароль
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: "Неверный email или пароль" },
        { status: 401 }
      );
    }

    // Генерируем JWT токен
    const token = generateToken(user);

    // Создаем ответ
    const response = NextResponse.json(
      { 
        message: "Вход выполнен успешно",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone
        }
      },
      { status: 200 }
    );

    // Устанавливаем cookie с токеном
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 // 24 часа
    });

    return response;

  } catch (error) {
    console.error("Ошибка при входе:", error);
    return NextResponse.json(
      { error: "Произошла ошибка при входе" },
      { status: 500 }
    );
  }
}

// Middleware перенесен в корневой файл middleware.ts 