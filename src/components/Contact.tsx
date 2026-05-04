import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Phone, MessageCircle, Mail, Clock } from "lucide-react";
import { business } from "../content";
import { Reveal } from "../lib/Reveal";

const SERVICES = ["SEO", "Google Ads", "Social Media", "Website", "Not sure yet"];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [hp, setHp] = useState(""); // honeypot

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" data-surface="dark" className="surface-dark relative pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-24 md:pb-28">
      <div className="container-v3 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-12 lg:gap-16 xl:gap-20 items-start">
        {/* Left — editorial copy + contact tiles */}
        <div>
          <Reveal>
            <p className="eyebrow text-white/55">Talk to us</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              className="mt-5 max-w-[14ch] balance text-white"
              style={{
                fontSize: "clamp(40px, 6vw, 84px)",
                lineHeight: "1.0",
                letterSpacing: "-0.034em",
                fontWeight: 700,
              }}
            >
              Tell us where
              <span className="text-white/55"> it hurts.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-[460px] text-[17px] sm:text-[18px] text-white/70 leading-relaxed">
              A founder reads every enquiry. We reply within 24 h on weekdays
              with a one-page audit and a 30-min screen-share call — no padded
              sales deck.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-3">
            <ContactTile
              icon={<Phone size={18} />}
              label="Call us"
              value={business.phone}
              caption="Mon–Fri, 9–6"
              href={business.phoneHref}
            />
            <ContactTile
              icon={<MessageCircle size={18} />}
              label="WhatsApp"
              value="Message us"
              caption="Reply within 1 h"
              href={business.whatsappHref}
              external
              tone="whatsapp"
            />
            <ContactTile
              icon={<Mail size={18} />}
              label="Email"
              value={business.email}
              caption="Reply within 24 h"
              href={business.emailHref}
            />
          </ul>
        </div>

        {/* Right — form */}
        <div className="rounded-[28px] sm:rounded-[36px] border border-white/10 bg-white/[0.04] backdrop-blur-md p-6 sm:p-8 md:p-10">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-white/55">Free proposal</p>
                  <p className="text-[12px] text-white/50">Reply within 24 h</p>
                </div>

                <Field label="Your name" name="name" required>
                  <input type="text" name="name" required autoComplete="name" className={inputCls} />
                </Field>
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <Field label="Email" name="email" required>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Phone (optional)" name="phone">
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      className={inputCls}
                    />
                  </Field>
                </div>
                <Field label="What do you need?" name="service">
                  <select name="service" defaultValue={SERVICES[4]} className={selectCls}>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Tell us briefly" name="message">
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Where you are now, where you want to be, and what's getting in the way."
                    className={`${inputCls} resize-none min-h-[120px]`}
                  />
                </Field>

                {/* Honeypot — hidden field bots love to fill in. */}
                <label className="absolute -left-[9999px] opacity-0" aria-hidden>
                  Leave this empty
                  <input
                    type="text"
                    tabIndex={-1}
                    value={hp}
                    onChange={(e) => setHp(e.target.value)}
                    autoComplete="off"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-medium text-[15px] py-3 transition-colors"
                >
                  Send My Free Proposal <ArrowRight size={15} />
                </button>

                <p className="text-[11px] text-white/45 leading-relaxed">
                  No pressure, no jargon. By submitting you agree to be contacted about your enquiry.
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-center py-4"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-ink">
                  <Check size={26} strokeWidth={3} />
                </div>
                <h3 className="mt-5 text-[24px] font-extrabold text-white">
                  We've got your details.
                </h3>
                <p className="mt-2 text-white/70 leading-relaxed">
                  A founder — not a sales rep — will reply personally within 24 h on weekdays.
                </p>

                <div className="mt-7 rounded-card border border-white/10 bg-white/[0.04] p-5 text-left space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-white">
                      <Clock size={15} strokeWidth={2.4} />
                    </span>
                    <div className="text-[13px] text-white/75 leading-relaxed">
                      <p className="font-bold text-white">Reply within 24 h</p>
                      <p>Weekdays. We screen-share the audit on a 30-min call.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-white">
                      <Phone size={14} strokeWidth={2.4} />
                    </span>
                    <div className="text-[13px] text-white/75 leading-relaxed">
                      <p className="font-bold text-white">Save our number</p>
                      <p>
                        Call-backs come from{" "}
                        <a
                          href={business.phoneHref}
                          className="text-white underline underline-offset-2 hover:opacity-80"
                        >
                          {business.phone}
                        </a>
                        . If we ring, that's us.
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={business.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-on-dark mt-6 inline-flex"
                >
                  <MessageCircle size={14} /> Or WhatsApp us now
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-2xl border border-white/15 bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder:text-white/40 outline-none transition focus:border-white/55 focus:bg-white/[0.06] focus:ring-2 focus:ring-white/15";

const selectCls = `${inputCls} appearance-none pr-10`;

function Field({
  label,
  name,
  required,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={name} className="block">
      <span className="block text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-1.5">
        {label}
        {required && <span className="text-white/30 ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}

function ContactTile({
  icon,
  label,
  value,
  caption,
  href,
  external,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  caption: string;
  href: string;
  external?: boolean;
  tone?: "whatsapp";
}) {
  const ring = tone === "whatsapp" ? "hover:border-dm-whatsapp/55" : "hover:border-white/30";
  return (
    <li>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={`group flex items-center gap-4 rounded-card border border-white/10 bg-white/[0.04] backdrop-blur-md p-4 sm:p-5 transition hover:bg-white/[0.07] hover:-translate-y-0.5 ${ring}`}
      >
        <span
          className={`grid h-12 w-12 place-items-center rounded-full ${
            tone === "whatsapp" ? "bg-dm-whatsapp/15 text-dm-whatsapp" : "bg-white/10 text-white"
          }`}
        >
          {icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/50">
            {label}
          </p>
          <p className="text-[16px] sm:text-[17px] font-bold text-white mt-0.5 truncate">{value}</p>
          <p className="text-[11.5px] text-white/45 mt-0.5">{caption}</p>
        </div>
      </a>
    </li>
  );
}
