// ============================================================
//  Medestra – Telegram Notification Service (Cloudflare Worker Proxy)
//  Bot Token & Chat ID are stored as encrypted Cloudflare Worker Secrets
//  and NEVER appear in client-side code.
// ============================================================

const TELEGRAM_PROXY_URL =
  import.meta.env.VITE_TELEGRAM_PROXY_URL ||
  'https://medestra-whatsapp.pharmacist-mahmoud0.workers.dev/telegram';

/**
 * Escape HTML special characters for Telegram HTML parse_mode
 */
function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * إرسال رسالة نصية إلى بوت التليجرام عبر Cloudflare Worker الآمن
 */
async function sendTelegramMessage(text: string): Promise<void> {
  try {
    await fetch(TELEGRAM_PROXY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
  } catch (err) {
    // لا نوقف العملية لو فشل الإشعار
    console.error('Telegram notification failed:', err);
  }
}

// ─── نوع رسالة التواصل ────────────────────────────────────────

export interface ContactMessageData {
  name: string;
  phone: string;
  clinic?: string;
  message: string;
}

/**
 * إشعار برسالة تواصل جديدة من الموقع
 */
export async function notifyContactMessage(data: ContactMessageData): Promise<void> {
  const now = new Date().toLocaleString('ar-EG', { timeZone: 'Africa/Cairo' });

  const text = [
    '📩 <b>رسالة تواصل جديدة – Medestra</b>',
    '',
    `👤 <b>الاسم:</b> ${escapeHtml(data.name)}`,
    `📞 <b>الهاتف:</b> ${escapeHtml(data.phone)}`,
    data.clinic ? `🏥 <b>العيادة/الشركة:</b> ${escapeHtml(data.clinic)}` : '',
    `💬 <b>الرسالة:</b> ${escapeHtml(data.message)}`,
    '',
    `🕐 <b>الوقت:</b> ${now}`,
  ]
    .filter(Boolean)
    .join('\n');

  await sendTelegramMessage(text);
}

// ─── نوع طلب الشراء ──────────────────────────────────────────

export interface PurchaseOrderData {
  name: string;
  phone: string;
  email: string;
  address: string;
  bookName: string;
  price: string;
  shipping: string;
  paymentMethod: string;
}

/**
 * إشعار بطلب شراء جديد
 */
export async function notifyPurchaseOrder(data: PurchaseOrderData): Promise<void> {
  const now = new Date().toLocaleString('ar-EG', { timeZone: 'Africa/Cairo' });

  const methodEmoji: Record<string, string> = {
    COD: '🚚',
    Instapay: '📲',
    'Paymob Card': '💳',
  };
  const emoji = methodEmoji[data.paymentMethod] ?? '💰';

  const text = [
    `🛒 <b>طلب شراء جديد – Medestra</b>`,
    '',
    `👤 <b>الاسم:</b> ${escapeHtml(data.name)}`,
    `📞 <b>الهاتف:</b> ${escapeHtml(data.phone)}`,
    `📧 <b>الإيميل:</b> ${escapeHtml(data.email)}`,
    `📍 <b>العنوان:</b> ${escapeHtml(data.address)}`,
    '',
    `📚 <b>الكتاب:</b> ${escapeHtml(data.bookName)}`,
    `💵 <b>سعر الكتاب:</b> ${escapeHtml(data.price)}`,
    `🚚 <b>الشحن:</b> ${escapeHtml(data.shipping)}`,
    `${emoji} <b>طريقة الدفع:</b> ${escapeHtml(data.paymentMethod)}`,
    '',
    `🕐 <b>الوقت:</b> ${now}`,
  ].join('\n');

  await sendTelegramMessage(text);
}
