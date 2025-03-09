import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    // Здесь будет логика обработки сообщения
    // Пока что просто возвращаем заглушку
    const response = {
      text: `Я получил ваше сообщение: "${message}". В данный момент я нахожусь в разработке и скоро смогу полноценно отвечать на ваши вопросы.`
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Bot error:", error);
    return NextResponse.json(
      { error: "Произошла ошибка при обработке сообщения" },
      { status: 500 }
    );
  }
} 