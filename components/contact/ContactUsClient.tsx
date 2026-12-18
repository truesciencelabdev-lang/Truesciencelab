"use client";

import React, { useActionState, useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
import { submitContactMessage, type ContactFormState } from "@/app/contact-us/actions";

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
    a: "All True Science Lab products are strictly for in vitro and laboratory research use only—not for human or veterinary consumption. We cannot provide medical advice or dosing guidance, though we can share analytical specifications.",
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
  const [formState, formAction, isPending] = useActionState(
    submitContactMessage,
    INITIAL_FORM_STATE
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [noticeEmail, setNoticeEmail] = useState("");
  const [noticeSubmitted, setNoticeSubmitted] = useState(false);

  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeEmail.trim()) return;
    setNoticeSubmitted(true);
    setNoticeEmail("");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-trl-black font-sans">
      {/* 1. Hero Section with Soft Mesh Gradient & Flanking True Science Lab Vials */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top_left,_rgba(46,230,184,0.16),_transparent_52%),radial-gradient(ellipse_at_top_right,_rgba(186,230,253,0.45),_transparent_52%),linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)]">
        {/* Left Floating Dedicated Non-Vial Analytical Caliper & Cuvette Card */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute left-6 xl:left-16 top-1/2 -translate-y-1/2 w-44 xl:w-52 aspect-square -rotate-6 rounded-[28px] overflow-hidden border-2 border-white/90 shadow-[0_24px_50px_-16px_rgba(10,25,48,0.18)]"
        >
          <Image
            src="/assets/brand/tsl-contact-left.jpg"
            alt="True Science Lab Precision Caliper and Quartz Cuvette"
            fill
            priority
            sizes="208px"
            className="object-cover"
          />
        </div>

        {/* Right Floating Dedicated Non-Vial Flask & Calibration Weights Card */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute right-6 xl:right-16 top-1/2 -translate-y-1/2 w-44 xl:w-52 aspect-square rotate-6 rounded-[28px] overflow-hidden border-2 border-white/90 shadow-[0_24px_50px_-16px_rgba(10,25,48,0.18)]"
        >
          <Image
            src="/assets/brand/tsl-contact-right.jpg"
            alt="True Science Lab Borosilicate Flask and Calibration Weights"
            fill
            priority
            sizes="208px"
            className="object-cover"
          />
        </div>

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-trl-black/10 shadow-2xs text-xs font-medium text-trl-black/80">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Typically respond within 24 hours
          </div>

          <h1 className="font-sans text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-[-0.03em] text-trl-black leading-[1.04]">
            How can we help?
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Our laboratory support team is here to assist your research facility with
            orders, batch Certificates of Analysis, compound inquiries, and institutional quotes.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:orders@truesciencelab.com"
              className="inline-flex items-center gap-2.5 rounded-full bg-trl-black hover:bg-trl-tealDark text-white px-7 py-3.5 text-sm font-semibold shadow-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email us</span>
            </a>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft text-trl-black border border-trl-black/12 px-7 py-3.5 text-sm font-semibold shadow-2xs transition-colors"
            >
              <span>Send a message</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Quick-Action Cards (Order Tracking + Batch COA Lookup) */}
      <section className="relative z-20 -mt-8 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/account"
            className="group flex items-center gap-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-trl-black/8 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-trl-teal/50 transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-trl-tealSoft text-trl-tealDark flex items-center justify-center shrink-0">
              <Search className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-trl-black group-hover:text-trl-tealDark transition-colors">
                Looking for your order?
              </p>
              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                Track order status, shipping updates, and carrier tracking numbers.
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 group-hover:text-trl-black transition-all shrink-0" />
          </Link>

          <Link
            href="/certificates"
            className="group flex items-center gap-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-trl-black/8 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-trl-teal/50 transition-all"
          >
            <div className="w-11 h-11 rounded-full bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-trl-black group-hover:text-trl-tealDark transition-colors">
                Verify a batch COA
              </p>
              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                Inspect third-party HPLC &amp; LC-MS purity reports by lot.
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 group-hover:text-trl-black transition-all shrink-0" />
          </Link>
        </div>
      </section>

      {/* 3. Direct Laboratory Inquiry Form (30% True Science Lab Distinct Section) */}
      <section id="contact-form" className="pt-14 sm:pt-16 pb-8 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="rounded-3xl bg-white border border-trl-black/8 p-6 sm:p-10 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 border-b border-slate-100">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-trl-black">
                Send a direct inquiry
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Submit a message directly to our laboratory support desk.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200/70 rounded-full px-3.5 py-1.5 self-start sm:self-auto">
              <Clock className="w-3.5 h-3.5 text-trl-tealDark" />
              <span>Mon–Fri · 09:00–18:00 EST</span>
            </div>
          </div>

          {formState.success ? (
            <div className="mt-8 flex flex-col items-center text-center gap-3 py-10 px-6 rounded-2xl bg-trl-tealSoft/60 border border-trl-teal/30">
              <CheckCircle2 className="w-11 h-11 text-trl-tealDark" />
              <h3 className="text-lg font-bold text-trl-black">Message Transmitted</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
                Thank you for contacting True Science Lab. Your inquiry has been routed to our
                laboratory support team and we will reply within one business day.
              </p>
            </div>
          ) : (
            <form action={formAction} className="mt-6 space-y-5">
              {formState.error && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formState.error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Dr. Jane Doe"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-trl-black placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="researcher@lab.org"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-trl-black placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-order"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Order or lot number <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-order"
                    name="orderNumber"
                    type="text"
                    placeholder="e.g. TSL-10482"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-trl-black placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="COA request, order support, bulk quote..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-trl-black placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Share details about your inquiry, compound lot number, or institutional requirements..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-trl-black placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-trl-tealDark transition-colors resize-none"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs text-slate-500">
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
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-trl-black hover:bg-trl-tealDark text-white px-7 py-3.5 text-sm font-semibold shadow-xs transition-colors disabled:opacity-50"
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

      {/* 4. Support FAQ Accordion */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-trl-black">
            Support FAQ
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Quick answers to common questions
          </p>
        </div>

        <div className="space-y-3">
          {SUPPORT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white border border-trl-black/8 shadow-2xs overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                >
                  <span className="text-sm sm:text-[15px] font-bold text-trl-black leading-snug">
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
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. "Still have questions?" Escalation Card */}
      <section className="pb-16 px-4 sm:px-6 max-w-xl mx-auto">
        <div className="rounded-3xl bg-white border border-trl-black/8 p-8 sm:p-10 text-center shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-full bg-trl-tealSoft text-trl-tealDark flex items-center justify-center mx-auto">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-trl-black">
            Still have questions?
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Need lot-specific documentation, bulk pricing, or order assistance? Reach our
            laboratory support team directly by email.
          </p>
          <div className="pt-2">
            <a
              href="mailto:orders@truesciencelab.com"
              className="inline-flex items-center gap-2.5 rounded-full bg-trl-black hover:bg-trl-tealDark text-white px-7 py-3.5 text-sm font-semibold shadow-xs transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email Support</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. Lab Notices Banner above Footer */}
      <section className="pb-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="rounded-3xl border border-trl-black/8 p-7 sm:p-11 bg-[radial-gradient(ellipse_at_left,_rgba(46,230,184,0.20),_transparent_55%),radial-gradient(ellipse_at_right,_rgba(186,230,253,0.45),_transparent_55%),linear-gradient(135deg,#F0FDFA_0%,#F8FAFC_100%)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-lg space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-trl-black">
              Lab notices from True Science Lab
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Catalog additions, newly published lot Certificates of Analysis, and supply or
              lead-time notices for your lab.
            </p>
          </div>

          {noticeSubmitted ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-trl-teal/40 px-5 py-3 text-xs sm:text-sm font-semibold text-trl-tealDark shadow-2xs">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Subscribed to True Science Lab lab notices.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNoticeSubmit}
              className="flex items-center w-full lg:w-auto lg:min-w-[380px] rounded-full bg-white border border-trl-black/10 p-1.5 shadow-2xs"
            >
              <input
                type="email"
                required
                value={noticeEmail}
                onChange={(e) => setNoticeEmail(e.target.value)}
                placeholder="Email"
                aria-label="Email for lab notices"
                className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-trl-black placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-trl-black hover:bg-trl-tealDark text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
              >
                Notify me
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer brandTitle="True Science Lab" giantText="TRUE SCIENCE LAB" />
    </div>
  );
}
