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
    q: "How quickly will I receive a response?",
    a: "Our laboratory support specialists typically respond within 24 hours on business days (Monday–Friday, 09:00–18:00 EST). Requests with an order number or lot code are prioritized.",
  },
  {
    q: "How can I track my order?",
    a: "You can check real-time fulfillment status, carrier tracking numbers, and order history anytime from your True Science Lab Account portal without waiting on email.",
  },
  {
    q: "I received the wrong item or my shipment arrived damaged. What should I do?",
    a: "Please send us a message above or email orders@truesciencelab.com with your order number and a clear photo of the packaging and vial label within 48 hours of delivery so we can issue a prompt replacement.",
  },
  {
    q: "How can I verify the quality of the compounds in my order?",
    a: "Every True Science Lab batch undergoes independent third-party HPLC and LC-MS analytical testing for ≥99% purity and identity. Visit our Certificates page to inspect lot-specific reports.",
  },
  {
    q: "Do you offer volume or institutional pricing?",
    a: "Yes. Accredited research facilities, university labs, and recurring institutional buyers qualify for tiered volume quotes. Include your compound list and target quantities in the inquiry form above.",
  },
  {
    q: "Can you recommend compounds or dosing protocols?",
    a: "All True Science Lab products are strictly for in-vitro and laboratory research use only—not for human or veterinary consumption. We cannot provide medical advice or dosing guidance, though we can share analytical specifications.",
  },
  {
    q: "How do I get a Certificate of Analysis (COA) for my lot?",
    a: "You can browse published batch reports on our Certificates page, or submit your vial's batch/lot number through the form above and our QA team will send the corresponding PDF.",
  },
  {
    q: "My payment was declined. What should I do?",
    a: "Verify that your billing ZIP code matches your card issuer's records and that international or specialty-merchant blocks are not active. If the issue persists, contact our support desk with the timestamp of your attempt.",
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

  // Differential scroll-driven parallax matching the reference's --sy / --rate / --drift mechanics
  const leftTopY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const leftBottomY = useTransform(smoothScroll, [0, 1], [0, 42]);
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
        className="relative trl-wash-page pt-16 sm:pt-24 pb-24 sm:pb-28 px-4 sm:px-6 overflow-hidden border-b border-trl-black/[0.06]"
      >
        <div className="relative max-w-[1392px] mx-auto">
          {/* Left-Top 3D TRL Vial */}
          <motion.div
            aria-hidden="true"
            style={{ y: leftTopY }}
            className="hidden lg:block pointer-events-none absolute -left-2 xl:left-6 -top-8 w-44 xl:w-52 h-60 xl:h-72 z-10"
          >
            <TrlVial3D
              compoundName="RETATRUTIDE"
              dosage="10 mg"
              accentColor="#2EE6B8"
              scrollProgress={vialScroll}
              pointerX={pointer.x}
              pointerY={pointer.y}
              baseTiltZ={0.22}
              baseSpinY={0.34}
              className="w-full h-full"
            />
          </motion.div>

          {/* Left-Bottom 3D TRL Vial */}
          <motion.div
            aria-hidden="true"
            style={{ y: leftBottomY }}
            className="hidden lg:block pointer-events-none absolute left-14 xl:left-32 bottom-[-56px] w-36 xl:w-44 h-52 xl:h-60 z-10"
          >
            <TrlVial3D
              compoundName="BPC-157"
              dosage="5 mg"
              accentColor="#38BDF8"
              scrollProgress={vialScroll * 1.15}
              pointerX={pointer.x * 1.1}
              pointerY={pointer.y}
              baseTiltZ={-0.18}
              baseSpinY={-0.25}
              className="w-full h-full"
            />
          </motion.div>

          {/* Right-Top 3D TRL Vial */}
          <motion.div
            aria-hidden="true"
            style={{ y: rightTopY }}
            className="hidden lg:block pointer-events-none absolute -right-2 xl:right-6 -top-6 w-44 xl:w-52 h-60 xl:h-72 z-10"
          >
            <TrlVial3D
              compoundName="TB-500"
              dosage="10 mg"
              accentColor="#818CF8"
              scrollProgress={-vialScroll}
              pointerX={pointer.x}
              pointerY={pointer.y}
              baseTiltZ={-0.22}
              baseSpinY={-0.36}
              className="w-full h-full"
            />
          </motion.div>

          {/* Right-Bottom 3D TRL Vial */}
          <motion.div
            aria-hidden="true"
            style={{ y: rightBottomY }}
            className="hidden lg:block pointer-events-none absolute right-14 xl:right-32 bottom-[-52px] w-36 xl:w-44 h-52 xl:h-60 z-10"
          >
            <TrlVial3D
              compoundName="GHK-Cu"
              dosage="50 mg"
              accentColor="#34D399"
              scrollProgress={-vialScroll * 1.1}
              pointerX={pointer.x * 1.1}
              pointerY={pointer.y}
              baseTiltZ={0.14}
              baseSpinY={0.22}
              className="w-full h-full"
            />
          </motion.div>

          {/* Centered Hero Copy */}
          <div className="relative z-20 max-w-2xl mx-auto text-center space-y-5">
            <div className="font-ui inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-trl-black/10 shadow-2xs text-xs font-medium text-trl-black/85">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              Typically respond within 24 hours
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-normal tracking-[-0.03em] text-trl-black leading-[1.04]">
              How can we help?
            </h1>

            <p className="text-[15px] sm:text-[17px] text-trl-muted max-w-xl mx-auto leading-relaxed">
              Our laboratory support team is here to assist your facility with orders, batch
              Certificates of Analysis, compound questions, and institutional quotes.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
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
                <span>Send a message</span>
                <ChevronRight className="w-4 h-4 text-trl-muted" />
              </a>
            </div>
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
                Looking for your order?
              </p>
              <p className="text-xs sm:text-[13px] text-trl-muted mt-0.5 line-clamp-2">
                Track order status, shipping updates, and tracking numbers.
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
                Verify a batch COA
              </p>
              <p className="text-xs sm:text-[13px] text-trl-muted mt-0.5 line-clamp-2">
                Inspect third-party HPLC &amp; ESI-MS purity reports by lot.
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
                Send a direct inquiry
              </h2>
              <p className="text-sm text-trl-muted mt-1">
                Submit a message directly to our laboratory support desk.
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
                Message Transmitted
              </h3>
              <p className="text-sm text-trl-muted max-w-md leading-relaxed">
                Thank you for contacting True Science Lab. Your inquiry has been routed to our
                laboratory support team and we will reply within one business day.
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
                    placeholder="Dr. Jane Doe"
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
                    Order or lot number <span className="text-trl-muted font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-order"
                    name="orderNumber"
                    type="text"
                    placeholder="e.g. TSL-10482"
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
                    placeholder="COA request, order support, bulk quote..."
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
                  placeholder="Share details about your inquiry, compound lot number, or institutional requirements..."
                  className="w-full rounded-2xl border border-trl-black/[0.08] bg-[#F6F8FC] px-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/65 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors resize-none"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs sm:text-[13px] text-trl-muted">
                  Direct email:{" "}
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
                      <span>Send message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. SUPPORT FAQ ACCORDION (CLEAN REFERENCE-STYLE CARDS)              */}
      {/* =================================================================== */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
            Support FAQ
          </h2>
          <p className="text-sm sm:text-[15px] text-trl-muted mt-2">
            Quick answers to common questions
          </p>
        </div>

        <div className="space-y-3">
          {SUPPORT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="trl-card rounded-[20px] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                >
                  <span className="font-sans text-base sm:text-[17px] font-semibold text-trl-black leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-trl-black text-white"
                        : "bg-slate-100 text-trl-black"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[15px] text-trl-muted leading-relaxed">
                    {item.a}
                  </div>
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
            Still have questions?
          </h3>
          <p className="text-sm text-trl-muted max-w-md mx-auto leading-relaxed">
            Need lot-specific documentation, bulk pricing, or order assistance? Reach our
            laboratory support team directly by email.
          </p>
          <div className="pt-2">
            <a
              href="mailto:orders@truesciencelab.com"
              className="trl-pill inline-flex items-center gap-2.5 rounded-full bg-trl-black hover:bg-trl-navy text-white px-7 py-3.5 text-sm font-semibold shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Email Support</span>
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
              Lab notices from True Science Lab
            </h3>
            <p className="text-sm sm:text-[15px] text-trl-muted leading-relaxed max-w-md">
              Catalog additions, newly published lot Certificates of Analysis, and supply or
              lead-time notices for your lab.
            </p>
          </div>

          <div className="lg:col-span-6">
            {noticeState === "success" ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed to True Science Lab lab notices.</span>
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
                    aria-label="Email for lab notices"
                    className="w-full rounded-full bg-white/95 border border-trl-black/10 pl-10 pr-4 py-3 text-sm text-trl-black placeholder:text-trl-muted/70 focus:outline-none focus:border-trl-tealDark shadow-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={noticeState === "loading"}
                  className="trl-pill rounded-full bg-trl-black hover:bg-trl-navy text-white px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-60"
                >
                  {noticeState === "loading" ? "Sending..." : "Notify me"}
                </button>
              </form>
            )}
            {noticeState === "error" && (
              <p className="mt-2 text-xs text-red-600 lg:text-right">
                Could not subscribe right now. Please try again shortly.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
