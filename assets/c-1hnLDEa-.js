/*!
 * Copyright (c) 2025-2026 Medestra Medical Digital Marketing (https://medestra.me)
 * All Rights Reserved. Proprietary & Confidential | Tax Reg. No. 773-830-537
 * Unauthorized copying, scraping, reverse-engineering, or AI cloning is strictly prohibited.
 * See https://medestra.me/COPYRIGHT.txt
 */
const c="https://medestra-whatsapp.pharmacist-mahmoud0.workers.dev/telegram";function n(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function i(e){try{await fetch(c,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:e})})}catch(o){console.error("Telegram notification failed:",o)}}async function s(e){const o=new Date().toLocaleString("ar-EG",{timeZone:"Africa/Cairo"}),t=["📩 <b>رسالة تواصل جديدة – Medestra</b>","",`👤 <b>الاسم:</b> ${n(e.name)}`,`📞 <b>الهاتف:</b> ${n(e.phone)}`,e.clinic?`🏥 <b>العيادة/الشركة:</b> ${n(e.clinic)}`:"",`💬 <b>الرسالة:</b> ${n(e.message)}`,"",`🕐 <b>الوقت:</b> ${o}`].filter(Boolean).join(`
`);await i(t)}async function b(e){const o=new Date().toLocaleString("ar-EG",{timeZone:"Africa/Cairo"}),r={COD:"🚚",Instapay:"📲","Paymob Card":"💳"}[e.paymentMethod]??"💰",a=["🛒 <b>طلب شراء جديد – Medestra</b>","",`👤 <b>الاسم:</b> ${n(e.name)}`,`📞 <b>الهاتف:</b> ${n(e.phone)}`,`📧 <b>الإيميل:</b> ${n(e.email)}`,`📍 <b>العنوان:</b> ${n(e.address)}`,"",`📚 <b>الكتاب:</b> ${n(e.bookName)}`,`💵 <b>سعر الكتاب:</b> ${n(e.price)}`,`🚚 <b>الشحن:</b> ${n(e.shipping)}`,`${r} <b>طريقة الدفع:</b> ${n(e.paymentMethod)}`,"",`🕐 <b>الوقت:</b> ${o}`].join(`
`);await i(a)}export{s as a,b as n};
