export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { nick, contact, mode, amount } = req.body || {};

  if (!nick || !contact || !amount) {
    return res.status(400).json({ error: 'Заполните все поля' });
  }

  const token = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;

  const text = [
    '🛒 Новый заказ на Робуксы',
    `Ник: ${nick}`,
    `Контакт: ${contact}`,
    `Способ: ${mode}`,
    `Количество: ${amount} R$`
  ].join('\n');

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: text
      })
    });

    if (!tgRes.ok) {
      return res.status(502).json({ error: 'Ошибка отправки в Telegram' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Ошибка сервера' });
  }
}

