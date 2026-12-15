import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, CheckCircle2, MapPin } from 'lucide-react';
import { BRAND } from '../data/renovationData';

export const ContactSection: React.FC = () => {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="bg-white/55 py-16 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl bg-[#142B49] p-8 text-white shadow-xl lg:grid-cols-12 sm:p-10">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#F28C28] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Contact Us • Free Consultation
            </span>
            <h2 className="mt-3 text-3xl font-extrabold">
              Let’s Discuss Your School’s Vision & Budget
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Book an on-campus site assessment or share photographs of your classrooms for a free
              preliminary 3D concept and cost estimate.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#F28C28]" />
                <span>+91 98000 00000 (Mon–Sat, 9:30 AM – 7:00 PM)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#F28C28]" />
                <span>hello@therenovations.in</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#F28C28]" />
                <span>Pan-India Educational Infrastructure Team</span>
              </div>
            </div>

            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                'Hello THE RENOVATIONS! We would like to book a free consultation for our school infrastructure.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#263B35] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#314b44]"
            >
              <MessageCircle className="h-4 w-4 text-[#F28C28]" />
              Chat Directly on WhatsApp
            </a>
          </div>

          <div className="rounded-2xl bg-white p-6 text-[#142B49] lg:col-span-6">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 className="h-10 w-10 text-[#263B35]" />
                <h3 className="mt-3 text-lg font-bold">Consultation Request Received!</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Our school infrastructure planner will reach out within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 rounded-xl bg-[#142B49] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h3 className="text-lg font-bold">Request a Call Back</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="School / Trust Name *"
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-base outline-none focus:border-[#F28C28] sm:text-sm"
                  />
                  <input
                    required
                    placeholder="Phone or WhatsApp *"
                    className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-base outline-none focus:border-[#F28C28] sm:text-sm"
                  />
                </div>
                <input
                  placeholder="City & State"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base outline-none focus:border-[#F28C28] sm:text-sm"
                />
                <textarea
                  rows={3}
                  placeholder="Tell us about your renovation goals or target timeline..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base outline-none focus:border-[#F28C28] sm:text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#F28C28] py-3 text-sm font-bold text-white shadow transition hover:bg-[#df7b18] cursor-pointer"
                >
                  Get Your Free Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
