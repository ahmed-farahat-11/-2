import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin, Sparkles, CheckCircle2, Building2, User, MessageSquare } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { notifyContactMessage } from '../services/telegramService';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', clinic: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { t } = useLanguage();

  const GOOGLE_SHEET_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby6Kwyfdjpz6zsyvPvlfDR-Ls0d8kNbTaDoJ9PdZl7XBescpjjDz9uKaVuU5u6hJ7HOkg/exec';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch(GOOGLE_SHEET_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      await notifyContactMessage({
        name: formState.name,
        phone: formState.phone,
        clinic: formState.clinic,
        message: formState.message,
      });

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', phone: '', clinic: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);

    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
      alert('حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى أو التواصل معنا عبر الواتساب.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-14 md:py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-white border border-slate-200/90 shadow-[0_4px_24px_-6px_rgba(15,23,42,0.05)] overflow-hidden">

          {/* Calm Informational Contact Info Panel */}
          <div className="lg:col-span-5 bg-slate-50/90 border-b lg:border-b-0 lg:border-e border-slate-200/80 p-6 sm:p-8 text-slate-900 flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 mb-2.5 leading-snug">
                {t.contact.heading}
              </h2>
              <p className="text-slate-600 mb-5 text-xs sm:text-sm md:text-base leading-relaxed">
                {t.contact.subheading}
              </p>

              {/* WhatsApp Direct CTA */}
              <a
                href="https://wa.me/+201130428384"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 px-5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all duration-200 shadow-xs hover:shadow-md active:scale-[0.99] w-full mb-5"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>{t.contact.whatsappBtn}</span>
              </a>

              {/* Compact Informational Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                <a
                  href="mailto:marketing@medestra.me"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white hover:border-[#00AEEF]/40 border border-slate-200/80 transition-all group shadow-2xs"
                >
                  <div className="w-9 h-9 bg-sky-50 text-[#0284c7] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{t.contact.email}</p>
                    <p className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-[#00AEEF] truncate transition-colors">
                      marketing@medestra.me
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/+201130428384"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white hover:border-[#00AEEF]/40 border border-slate-200/80 transition-all group shadow-2xs"
                >
                  <div className="w-9 h-9 bg-sky-50 text-[#0284c7] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{t.contact.call}</p>
                    <p className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-[#00AEEF] transition-colors" dir="ltr">
                      +20 113 042 8384
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Medestra+Marketing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white hover:border-[#00AEEF]/40 border border-slate-200/80 transition-all group shadow-2xs"
                >
                  <div className="w-9 h-9 bg-sky-50 text-[#0284c7] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{t.contact.addressTitle}</p>
                    <p className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-[#00AEEF] truncate transition-colors">
                      {t.contact.address}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center bg-white">
            <h3 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 mb-5">
              {t.contact.formTitle}
            </h3>

            <form
              onSubmit={handleSubmit}
              toolname="medestra_contact_form"
              tooldescription="Submit a medical digital marketing consultation request for clinics, hospitals, or pharmacies in Egypt, Saudi Arabia (KSA), and Italy."
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#00AEEF]/20 focus:border-[#00AEEF] outline-none transition-all text-xs sm:text-sm"
                    placeholder={t.contact.namePlaceholder}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formState.phone}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#00AEEF]/20 focus:border-[#00AEEF] outline-none transition-all text-xs sm:text-sm"
                    placeholder={t.contact.phonePlaceholder}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="clinic" className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.contact.clinicLabel}
                </label>
                <input
                  type="text"
                  id="clinic"
                  name="clinic"
                  value={formState.clinic}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#00AEEF]/20 focus:border-[#00AEEF] outline-none transition-all text-xs sm:text-sm"
                  placeholder={t.contact.clinicPlaceholder}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formState.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-[#00AEEF]/20 focus:border-[#00AEEF] outline-none transition-all resize-none text-xs sm:text-sm"
                  placeholder={t.contact.messagePlaceholder}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3.5 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] ${
                  isSuccess
                    ? 'bg-emerald-500 text-white cursor-default'
                    : 'bg-[#00AEEF] hover:bg-[#0284c7] text-white shadow-xs hover:shadow-md'
                }`}
              >
                {isSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.contact.success}</span>
                  </>
                ) : (
                  <>
                    <span>{isSubmitting ? t.contact.submitting : t.contact.submit}</span>
                    {!isSubmitting && <Send className="w-4 h-4" />}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
