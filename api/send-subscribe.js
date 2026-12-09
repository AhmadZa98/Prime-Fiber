/**
 * Serverless API: يستقبل بيانات الاشتراك ويرسلها لتلجرام.
 * التوكن والـ chat_id يكونان في متغيرات البيئة على السيرفر فقط (لا تظهر في الفرونت).
 */

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_IDS = (process.env.TELEGRAM_CHAT_IDS || '')
  .split(',')
  .map((id) => id.trim())
  .filter(Boolean);

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sanitize(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return escapeHtml(String(value).trim().slice(0, maxLen));
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!TELEGRAM_BOT_TOKEN || TELEGRAM_CHAT_IDS.length === 0) {
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const planName = sanitize(body.planName || 'لم تحدد', 100);
    const name = sanitize(body.name || '', 200);
    const phone = sanitize(body.phone || '', 50);
    const address = sanitize(body.address || '', 300);

    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required' });
    }

    const text = [
      '🆕 <b>طلب اشتراك جديد</b>',
      '',
      `<b>الباقة:</b> ${planName}`,
      `<b>الاسم:</b> ${name}`,
      `<b>الهاتف:</b> ${phone}`,
      `<b>المدينة / المنطقة:</b> ${address}`,
    ].join('\n');

    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const results = await Promise.allSettled(
      TELEGRAM_CHAT_IDS.map((chatId) =>
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
          }),
        })
      )
    );

    const anyOk = results.some(
      (r) => r.status === 'fulfilled' && r.value && r.value.ok !== false
    );
    if (!anyOk) {
      return res.status(502).json({ error: 'Failed to send' });
    }
    return res.status(200).json({ success: true });
  } catch (e) {
    console.error('send-subscribe error', e);
    return res.status(500).json({ error: 'Server error' });
  }
}
