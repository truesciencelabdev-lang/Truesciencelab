"use client";

import React, { useActionState, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  HelpCircle,
  Loader2,
  Mail,
  Minus,
  Plus,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import Footer from "@/components/Footer";
import { submitContactMessage, type ContactFormState } from "@/app/(frontend)/contact-us/actions";

const TrlVial3D = dynamic(() => import("@/components/three/TrlVial3D"), {
  ssr: false,
});

const INITIAL_FORM_STATE: ContactFormState = { success: false };

const SUPPORT_FAQS = [
  {
    q: "When will someone answer my message?",
    a: "Usually within one business day. Our team works Monday–Friday, 09:00–18:00 EST. Adding your order or lot number helps us find the right record.",
  },
  {
    q: "Where can I see tracking?",
    a: "When the order ships, we email you a tracking link. The same link appears in your account, along with order status and past orders.",
  },
  {
    q: "My package arrived damaged, or something is wrong or missing. What now?",
    a: "Email orders@truesciencelab.com within 7 calendar days of delivery with your order number, a short summary and photos. The contact form cannot take files. We offer a free replacement or a full refund.",
  },
  {
    q: "Who tests the compounds, and what do they measure?",
    a: "An independent laboratory tests a sample from each lot: HPLC for purity (target ≥99%) and ESI-MS for mass. Once published, results appear on our Certificates page.",
  },
  {
    q: "Can my institution get a volume quote?",
    a: "Yes. Laboratories, universities and repeat institutional accounts can ask for one. List the compounds, quantities and institution in the form above, and we will reply by email.",
  },
  {
    q: "Do you give usage or medical advice?",
    a: "No. Support gives no medical, clinical or dosing guidance. Every product is for in-vitro laboratory research only, never for human or veterinary use. We can answer questions about specifications, lots and storage.",
  },
  {
    q: "What if my lot's COA is not on the Certificates page?",
    a: "That page shows published certificates only. For any other lot, use the form above to send us the lot number on your vial label, and we will reply.",
  },
  {
    q: "What can I do if payment is declined?",
    a: "Ask us for a new payment link and include your order number. Your bank can explain why the charge was refused. Payment happens only through our secure Stripe link; never send us card details.",
  },
] as const;

export default function ContactUsClient() {
  const heroRef = useRef<HTMLElement>(null);
  const [formState, formAction, isPending] = useActionState(
    submitContactMessage,
    INITIAL_FORM_STATE
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [noticeEmail, setNoticeEmail] = useState("");
  const [noticeState, setNoticeState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [vialScroll, setVialScroll] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothScroll, "change", (latest) => {
    setVialScroll(latest);
  });

  const rightTopY = useTransform(smoothScroll, [0, 1], [0, -48]);
  const rightBottomY = useTransform(smoothScroll, [0, 1], [0, 52]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setPointer({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  const handleHeroPointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const handleNoticeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeEmail.trim()) return;
    setNoticeState("loading");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: noticeEmail.trim() }),
      });
      if (!res.ok) throw new Error("Failed");
      setNoticeState("success");
      setNoticeEmail("");
    } catch {
      setNoticeState("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans overflow-x-clip">
      {/* =================================================================== */}
      {/* 1. PASTEL HERO WITH 4 FLANKING SCROLL-LINKED 3D TRL VIALS           */}
      {/* =================================================================== */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative trl-wash-page -mt-[68px] sm:-mt-[84px] pt-[132px] sm:pt-[180px] pb-24 sm:pb-28 px-4 sm:px-6 overflow-hidden border-b border-trl-black/[0.06]"
      >
        <div className="relative max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Side on Desktop / Centered on Mobile: Hero Copy */}
          <div className="relative z-20 lg:col-span-7 text-center lg:text-left space-y-5">
            <div className="font-ui inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-trl-black/10 shadow-2xs text-xs font-medium text-trl-black/85">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              Usual reply: one business day
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-normal tracking-[-0.03em] text-trl-black leading-[1.04]">
              Got a question?
            </h1>

            <p className="text-[15px] sm:text-[17px] text-trl-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Contact us about an order, a lot certificate, a product specification or a
              quote for your institution. Staff answer on weekdays.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="mailto:orders@truesciencelab.com"
                className="trl-pill inline-flex items-center gap-2.5 rounded-full bg-trl-black hover:bg-trl-navy text-white px-7 py-3.5 text-sm font-semibold shadow-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Email us</span>
              </a>
              <a
                href="#contact-form"
                className="trl-pill inline-flex items-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft/60 text-trl-black border border-trl-black/12 px-7 py-3.5 text-sm font-semibold shadow-2xs"
              >
                <span>Use the form</span>
                <ChevronRight className="w-4 h-4 text-trl-muted" />
              </a>
            </div>
          </div>

          {/* Right Side: Balanced 3D Vial Duo */}
          <div className="hidden lg:flex lg:col-span-5 relative items-center justify-center min-h-[340px]">
            <motion.div
              aria-hidden="true"
              style={{ y: rightBottomY }}
              className="pointer-events-none relative -mr-4 mt-10 w-44 xl:w-48 h-60 xl:h-64 z-20"
            >
              <TrlVial3D
                compoundName="RETATRUTIDE"
                dosage="10 mg"
                scrollProgress={-vialScroll * 1.1}
                pointerX={pointer.x * 1.1}
                pointerY={pointer.y}
                baseTiltZ={0.14}
                baseSpinY={0.22}
                className="w-full h-full"
              />
            </motion.div>

            <motion.div
              aria-hidden="true"
              style={{ y: rightTopY }}
              className="pointer-events-none relative -ml-4 -mt-8 w-52 xl:w-56 h-72 xl:h-76 z-10"
            >
              <TrlVial3D
                compoundName="RETATRUTIDE"
                dosage="10 mg"
                scrollProgress={-vialScroll}
                pointerX={pointer.x}
                pointerY={pointer.y}
                baseTiltZ={-0.18}
                baseSpinY={-0.28}
                className="w-full h-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. QUICK-ACTION ROUTING CARDS                                       */}
      {/* =================================================================== */}
      <section className="relative z-20 -mt-9 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/account"
            className="group trl-card rounded-[22px] flex items-center gap-4 p-4 sm:p-5 hover:-translate-y-0.5 transition-all"
          >
            <div className="w-11 h-11 rounded-2xl bg-trl-tealSoft text-trl-tealDark flex items-center justify-center shrink-0">
              <Search className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-trl-black group-hover:text-trl-tealDark transition-colors">
                Checking on an order?
              </p>
              <p className="text-xs sm:text-[13px] text-trl-muted mt-0.5 line-clamp-2">
                Log in for order status and tracking links.
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-trl-muted group-hover:translate-x-0.5 group-hover:text-trl-black transition-all shrink-0" />
          </Link>

          <Link
            href="/certificates"
            className="group trl-card rounded-[22px] flex items-center gap-4 p-4 sm:p-5 hover:-translate-y-0.5 transition-all"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#EAF2FE] text-sky-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-trl-black group-hover:text-trl-tealDark transition-colors">
                Find a certificate
              </p>
              <p className="text-xs sm:text-[13px] text-trl-muted mt-0.5 line-clamp-2">
                Search published HPLC &amp; ESI-MS results by lot.
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-trl-muted group-hover:translate-x-0.5 group-hover:text-trl-black transition-all shrink-0" />
          </Link>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. DIRECT LABORATORY INQUIRY FORM                                   */}
      {/* =================================================================== */}
      <section id="contact-form" className="pt-14 sm:pt-16 pb-8 px-4 sm:px-6 max-w-3xl mx-auto scroll-mt-24">
        <div className="trl-card rounded-[28px] p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 border-b border-trl-black/[0.07]">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-trl-black">
                Write to our team
              </h2>
              <p className="text-sm text-trl-muted mt-1">
                Use this form and we will answer by email.
              </p>
            </div>
            <div className="font-ui inline-flex items-center gap-2 text-xs font-medium text-trl-muted bg-[#F6F8FC] border border-trl-black/[0.08] rounded-full px-3.5 py-1.5 self-start sm:self-auto">
              <Clock className="w-3.5 h-3.5 text-trl-tealDark" />
              <span>Mon–Fri · 09:00–18:00 EST</span>
            </div>
          </div>

          {formState.success ? (
            <div className="mt-8 flex flex-col items-center text-center gap-3 py-10 px-6 rounded-[22px] bg-trl-tealSoft/60 border border-trl-teal/30">
              <CheckCircle2 className="w-11 h-11 text-trl-tealDark" />
              <h3 className="font-display text-2xl font-normal text-trl-black">
                Message Received
              </h3>
              <p className="text-sm text-trl-muted max-w-md leading-relaxed">
                Thank you. Our support team has your message and usually replies by email
                within one business day, Monday to Friday.
              </p>
            </div>
          ) : (
            <form action={formAction} className="mt-6 space-y-5">
              {formState.error && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formState.error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    className="w-full rounded-2xl border border-trl-black/[0.08] bg-[#F6F8FC] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="researcher@lab.org"
                    className="w-full rounded-2xl border border-trl-black/[0.08] bg-[#F6F8FC] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-order"
                    className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black mb-1.5"
                  >
                    Lot or order number <span className="text-trl-muted font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-order"
                    name="orderNumber"
                    type="text"
                    placeholder="e.g. 1013"
                    className="w-full rounded-2xl border border-trl-black/[0.08] bg-[#F6F8FC] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Lot certificate, order, volume quote..."
                    className="w-full rounded-2xl border border-trl-black/[0.08] bg-[#F6F8FC] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-ui block text-xs sm:text-[13px] font-semibold text-trl-black mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Your question, plus any compound name, lot number or quantity involved..."
                  className="w-full rounded-2xl border border-trl-black/[0.08] bg-[#F6F8FC] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors resize-none"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs sm:text-[13px] text-trl-muted">
                  Or email:{" "}
                  <a
                    href="mailto:orders@truesciencelab.com"
                    className="font-semibold text-trl-black hover:text-trl-tealDark underline underline-offset-2"
                  >
                    orders@truesciencelab.com
                  </a>
                </p>

                <button
                  type="submit"
                  disabled={isPending}
                  className="trl-pill inline-flex items-center justify-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-7 py-3.5 text-sm font-semibold shadow-sm cursor-pointer disabled:opacity-50"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. SUPPORT FAQ ACCORDION (HOMEPAGE 2-COLUMN HAIRLINE STYLE)         */}
      {/* =================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-10 sm:py-16 border-t border-trl-black/[0.06]">
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <h2 className="font-display text-[28px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
            Quick answers
          </h2>
          <Link
            href="/faq"
            className="text-xs sm:text-sm font-semibold text-trl-tealDark hover:underline underline-offset-4 whitespace-nowrap"
          >
            All FAQs →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {SUPPORT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="border-t border-trl-black/[0.09]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 sm:py-6 flex items-start justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-sans text-[15px] sm:text-[18px] font-semibold leading-snug text-trl-black group-hover:text-trl-tealDark transition-colors">
                    {item.q}
                  </span>
                  <span className="shrink-0 mt-0.5 sm:mt-1 text-trl-muted group-hover:text-trl-black">
                    {isOpen ? (
                      <Minus className="w-4 h-4 sm:w-5 sm:h-5" />
                    ) : (
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <p className="pb-5 sm:pb-6 pr-4 sm:pr-8 text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. "STILL HAVE QUESTIONS?" ESCALATION CARD                          */}
      {/* =================================================================== */}
      <section className="pb-16 px-4 sm:px-6 max-w-xl mx-auto">
        <div className="trl-card rounded-[28px] p-8 sm:p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#EFEBFD] text-indigo-800 flex items-center justify-center mx-auto">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-trl-black">
            Need something else?
          </h3>
          <p className="text-sm text-trl-muted max-w-md mx-auto leading-relaxed">
            Email us about a quote, lot or order, and include any lot or order
            number.
          </p>
          <div className="pt-2">
            <a
              href="mailto:orders@truesciencelab.com"
              className="trl-pill inline-flex items-center gap-2.5 rounded-full bg-trl-black hover:bg-trl-navy text-white px-7 py-3.5 text-sm font-semibold shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Send Email</span>
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. LAB NOTICES BANNER ABOVE FOOTER (PASTEL WASH-X CARD)             */}
      {/* =================================================================== */}
      <section className="pb-20 px-4 sm:px-6 max-w-[1392px] mx-auto">
        <div className="trl-wash-x rounded-[28px] p-7 sm:p-10 lg:p-12 border border-trl-black/[0.05] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-2">
            <h3 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-normal tracking-[-0.03em] text-trl-black">
              Batch news from True Science Lab
            </h3>
            <p className="text-sm sm:text-[15px] text-trl-muted leading-relaxed max-w-md">
              Email updates when we add a compound, publish a certificate or expect a change
              in supply.
            </p>
          </div>

          <div className="lg:col-span-6">
            {noticeState === "success" ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>You are signed up for batch news.</span>
              </div>
            ) : (
              <form
                onSubmit={handleNoticeSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:justify-end"
              >
                <div className="relative flex-1 sm:max-w-xs">
                  <Mail className="w-4 h-4 text-trl-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={noticeEmail}
                    onChange={(e) => setNoticeEmail(e.target.value)}
                    placeholder="Email"
                    aria-label="Email for batch news"
                    className="w-full rounded-full bg-white/95 border border-trl-black/10 pl-10 pr-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/70 focus:outline-none focus:border-trl-tealDark shadow-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={noticeState === "loading"}
                  className="trl-pill rounded-full bg-trl-black hover:bg-trl-navy text-white px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-60"
                >
                  {noticeState === "loading" ? "Sending..." : "Sign up"}
                </button>
              </form>
            )}
            {noticeState === "error" && (
              <p className="mt-2 text-xs text-red-600 lg:text-right">
                Your subscription did not go through. Try again soon.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
