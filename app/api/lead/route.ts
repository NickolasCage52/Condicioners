import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, source, quiz_data, telegram, comment, call_time, tag, tariff } =
      body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Имя и телефон обязательны" },
        { status: 400 }
      );
    }

    const message = [
      "🔔 Новая заявка с сайта ТермоРай",
      `👤 Имя: ${name}`,
      `📞 Телефон: ${phone}`,
      `📋 Источник: ${source || "форма"}${tag ? ` (${tag})` : ""}`,
      quiz_data &&
        Object.keys(quiz_data).length > 0 &&
        `🏠 Данные квиза: ${JSON.stringify(quiz_data, null, 2)}`,
      telegram && `📱 Telegram: ${telegram}`,
      call_time && `⏰ Удобное время: ${call_time}`,
      tariff && `📦 Тариф: ${tariff}`,
      comment && `💬 Комментарий: ${comment}`,
      `🕐 Время: ${new Date().toLocaleString("ru-RU")}`,
    ]
      .filter(Boolean)
      .join("\n");

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (botToken && chatId) {
      const resp = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
          }),
        }
      );

      if (!resp.ok) {
        const err = await resp.text();
        console.error("Telegram API error:", err);
        return NextResponse.json(
          { error: "Ошибка отправки в Telegram" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Lead API error:", e);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}
