// Module
import TelegramBot from "node-telegram-bot-api";
import { config } from "dotenv";
import { onStart } from "./src/onStart.js";
import { onCourses } from "./src/onCourses.js";
import { onRegister } from "./src/onRegister.js";

// commonJS
// const TelegramBot = require("node-telegram-bot-api");
// const { config } = require("dotenv");

config();

const TOKEN = process.env.BOT_TOKEN;

const bot = new TelegramBot(TOKEN, { polling: true });

// Arrow function (strelkali funksiya)
bot.on("message", (msg) => {
  // console.log(msg);
  const chatId = msg.chat.id;
  const text = msg.text;
  const firstName = msg.chat.first_name;

  //   bot.sendMessage(chatId, text);

  if (text == "/start" || text == "Boshlash 🔥") {
    onStart(chatId, firstName);
  } else if (text == "📚 Kurslar" || text == "⬅️ Orqaga") {
    onCourses(chatId);
  } else if (text == "ℹ️ Markaz haqida") {
    // Example: O'quv markaz manzili (Tashkent)
    const latitude = 41.3781989;
    const longitude = 60.3694056;

    bot.sendMessage(chatId, "📍 Bizning o‘quv markaz joylashuvi:");
    bot.sendLocation(chatId, latitude, longitude);
  } else if (text == "✍️ Ro‘yxatdan o‘tish") {
    onRegister(chatId);
  } else {
    bot.sendMessage(
      chatId,
      `
    ⚠️ Kechirasiz, men sizning xabaringizni tushunmadim.

Iltimos, quyidagi tugmani bosing 👇
/start
    `
    );
  }
});

bot.on("callback_query", (query) => {
  console.log(query);
  const chatId = query.message.chat.id;
  const data = query.data;

  if (data == "course_english") {
    bot.sendMessage(
      chatId,
      `
    🇬🇧 Ingliz tili kursi haqida:

📆 Davomiyligi: 3 oy  
⏰ Darslar: Haftasiga 3 marta (1,5 soatdan)  
👨‍🏫 O‘qituvchi: Tajribali filologlar  
💰 Narxi: 350 000 so‘m / oy

✍️ Agar sizni bu kurs qiziqtirsa, “Ro‘yxatdan o‘tish” tugmasini bosing.

    `,
      {
        reply_markup: {
          keyboard: [
            [{ text: "✍️ Ro‘yxatdan o‘tish" }],
            [{ text: "⬅️ Orqaga" }],
          ],
          resize_keyboard: true,
        },
      }
    );
  } else if (data == "course_russian") {
    bot.sendMessage(chatId, `Russian`);
  }

  // bot.sendMessage(chatId, data);
});

console.log("Bot ishga tushdi...");

export { bot };
