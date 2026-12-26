// Free instant owner alerts via Telegram Bot (and optional CallMeBot WhatsApp).
// Configure in .env.local (and Vercel Environment Variables):
//   TELEGRAM_BOT_TOKEN=123456:ABC...
//   TELEGRAM_CHAT_ID=your_chat_id
//
// Optional WhatsApp via CallMeBot:
//   ADMIN_WA_PHONE=91XXXXXXXXXX
//   CALLMEBOT_APIKEY=your_api_key
//
// Silently skips when not configured so it can never break signup or checkout.
export async function sendAdminTelegram(message: string): Promise<boolean> {
  const token = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || "").trim();
  if (!token || !chatId || !message.trim()) return false;

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message.slice(0, 3500),
      }),
      signal: ctrl.signal,
      cache: "no-store",
    });
    clearTimeout(timer);
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendAdminWhatsApp(message: string): Promise<boolean> {
  // Always fire Telegram alert as well if configured.
  const tgPromise = sendAdminTelegram(message);

  const phone = (process.env.ADMIN_WA_PHONE || "").replace(/\D/g, "");
  const apikey = (process.env.CALLMEBOT_APIKEY || "").trim();
  let waOk = false;

  if (phone && apikey && message.trim()) {
    const url =
      `https://api.callmebot.com/whatsapp.php` +
      `?phone=${encodeURIComponent(phone)}` +
      `&text=${encodeURIComponent(message.slice(0, 900))}` +
      `&apikey=${encodeURIComponent(apikey)}`;

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch(url, { method: "GET", signal: ctrl.signal, cache: "no-store" });
      clearTimeout(timer);
      waOk = res.ok;
    } catch {
      waOk = false;
    }
  }

  const tgOk = await tgPromise;
  return tgOk || waOk;
}
