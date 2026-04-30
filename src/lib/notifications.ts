/** Notify shop owner via Telegram and/or WhatsApp (CallMeBot). Missing env vars are skipped. */

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function notifyNewOrderPlain(message: string): Promise<void> {
  await Promise.all([sendTelegram(message), sendWhatsAppViaCallMeBot(message)]);
}

export async function notifyNewOrderHtml(html: string): Promise<void> {
  await Promise.all([sendTelegramHtml(html), sendWhatsAppViaCallMeBot(html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim())]);
}

async function sendTelegramHtml(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("[telegram]", res.status, err);
  }
}

async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const safe = escapeHtml(text);
  await sendTelegramHtml(safe);
}

/**
 * Send WhatsApp via CallMeBot to an E.164 number (no +). Requires WHATSAPP_CALLMEBOT_APIKEY.
 * For customer numbers, recipients may need to have opted in per CallMeBot rules.
 */
export async function sendWhatsAppViaCallMeBotToNumber(
  phoneE164NoPlus: string,
  text: string,
  apikey?: string,
): Promise<void> {
  const key = apikey ?? process.env.WHATSAPP_CALLMEBOT_APIKEY;
  if (!key || !phoneE164NoPlus) return;

  const url =
    `https://api.callmebot.com/whatsapp.php?` +
    new URLSearchParams({
      phone: phoneE164NoPlus,
      text,
      apikey: key,
    }).toString();

  const res = await fetch(url, { method: "GET", cache: "no-store" });
  if (!res.ok) {
    console.error("[whatsapp callmebot]", phoneE164NoPlus.slice(0, 5) + "…", res.status, await res.text());
  }
}

/** https://www.callmebot.com/blog/free-api-whatsapp-messages/ — shop owner inbox (WHATSAPP_PHONE_E164_NO_PLUS). */
async function sendWhatsAppViaCallMeBot(text: string): Promise<void> {
  const apikey = process.env.WHATSAPP_CALLMEBOT_APIKEY;
  const phone = process.env.WHATSAPP_PHONE_E164_NO_PLUS;
  if (!apikey || !phone) return;

  await sendWhatsAppViaCallMeBotToNumber(phone, text, apikey);
}
