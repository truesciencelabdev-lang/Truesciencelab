import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Lock, Award, Users, FlaskConical, ArrowRight } from "lucide-react";
import MilitaryDiscountSection from "@/components/MilitaryDiscountSection";
import AboutPageAnimator from "@/components/about/AboutPageAnimator";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Military Discount Request | True Science Lab";
const DESCRIPTION =
  "Request the military discount from True Science Lab: 25% off one order of research peptides for qualified military and veteran researchers aged 21+.";
const PAGE_URL = `${siteUrl}/military-discount`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/assets/brand/tsl-military-flag-hero.jpg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/brand/tsl-military-flag-hero.jpg`],
  },
};

const eligibilityGroups = [
  {
    icon: ShieldCheck,
    title: "Active Duty",
    description: "Full-time members of any U.S. military branch.",
  },
  {
    icon: Award,
    title: "Guard & Reserve",
    description: "Members of any Reserve component or the National Guard.",
  },
  {
    icon: FlaskConical,
    title: "Veterans",
    description: "Former members of any branch, honorably discharged.",
  },
  {
    icon: Users,
    title: "Family Members",
    description: "Military or veteran spouses and dependents, 21+.",
  },
];

export default function MilitaryDiscountPage() {
  return (
    // data-clarity-mask is in the INITIAL HTML. The form below collects a full
    // name, an email and a military/veteran ID photo, and renders the chosen
    // file's NAME as page text, which Clarity's input masking would not cover.
    <main className="min-h-screen bg-white text-trl-black font-sans" data-clarity-mask="true">
      <AboutPageAnimator>
        {/* ========================================================= */}
        {/* 1. HERO                                                   */}
        {/* ========================================================= */}
        <section className="pt-24 sm:pt-28 pb-14 sm:pb-18 bg-white border-b border-trl-black/[0.08]">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6 text-center">
            <div className="flex justify-center mb-6">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Military Discount Request" },
                ]}
              />
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="about-fade font-ui inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-trl-tealSoft text-trl-tealDark text-[11px] font-semibold uppercase tracking-[0.12em] mb-6">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Military Community</span>
              </div>

              <h1 className="about-fade font-display text-4xl sm:text-5xl lg:text-[58px] font-normal tracking-[-0.03em] leading-[1.06] text-trl-black mb-5">
                Military Discount <span className="italic">for Researchers</span>
              </h1>

              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed mb-8 max-w-2xl mx-auto">
                Veterans, service members, spouses and dependents who are qualified
                researchers aged 21 or older can request{" "}
                <strong className="text-trl-black font-semibold">25% off one order</strong> by
                sending a military or veteran ID photo. If our team approves it, we email a
                single-use code within 1–2 business days; later orders need a new request.
              </p>

              <div className="about-fade flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 font-ui text-[11px] font-semibold text-trl-black uppercase tracking-wider">
                {["25% Single-Use Code", "1–2 Workdays", "Reviewed By Our Team", "Per-Order Request"].map(
                  (label) => (
                    <span key={label} className="px-2.5 py-1 rounded-full bg-slate-100 border border-trl-black/[0.06]">
                      {label}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. FLAG PORTRAIT + MISSION STATEMENT                      */}
        {/* ========================================================= */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Tall flag portrait — matches the photo's natural orientation instead of cropping/letterboxing it into a wide banner */}
            <div className="about-fade lg:col-span-5 relative rounded-3xl sm:rounded-[32px] overflow-hidden border border-trl-black/[0.08] shadow-2xs min-h-[360px] sm:min-h-[440px] md:min-h-[560px] group">
              <Image
                src="/assets/brand/tsl-military-flag-hero.jpg"
                alt="American flag with its stars and stripes"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_32%] transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-trl-navy/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white/95 backdrop-blur-sm px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl shadow-sm border border-white/40">
                <span className="text-trl-black font-semibold text-xs sm:text-sm tracking-tight flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-trl-tealDark" /> Military Community
                </span>
              </div>
            </div>

            {/* Mission statement */}
            <div className="about-fade lg:col-span-7 flex flex-col justify-center">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Our Thanks
              </span>
              <h2 className="font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-4 leading-[1.1]">
                What the Discount Covers
              </h2>
              <p className="text-[13.5px] sm:text-base text-trl-muted leading-relaxed mb-4 max-w-xl">
                This discount is how we thank military members, veterans and their families for their service.
                Each approved request earns one code, good for 25% off a single order. Once used, the code is
                spent. When you plan another purchase, send us a new request.
              </p>
              <p className="text-[13.5px] sm:text-base text-trl-muted leading-relaxed max-w-xl">
                Use the form below to send your ID photo. One of our staff checks it, and approved
                requests receive a code by email within 1–2 business days.
              </p>

              <div className="flex items-center gap-2.5 mt-7 text-trl-black">
                <div className="w-9 h-9 rounded-xl bg-trl-tealSoft flex items-center justify-center text-trl-tealDark shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm text-trl-muted">
                  Your photo is emailed to our{" "}
                  <strong className="text-trl-black font-semibold">support team</strong> — this website saves no copy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. WHO QUALIFIES                                          */}
        {/* ========================================================= */}
        <section className="py-12 sm:py-20 bg-[#F6F8FC] border-y border-trl-black/[0.05]">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Applicants
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                Eligibility
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                Each applicant must belong to one group below and be a qualified researcher aged 21+.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {eligibilityGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.title}
                    className="about-stagger-item trl-card rounded-2xl sm:rounded-[22px] p-6 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-trl-tealSoft flex items-center justify-center mb-4 text-trl-tealDark">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-trl-black text-base mb-2">{group.title}</h3>
                    <p className="text-xs sm:text-sm text-trl-muted leading-relaxed">{group.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. VERIFICATION FORM (Dark Night Surface + Form Card)     */}
        {/* ========================================================= */}
        <MilitaryDiscountSection showForm={true} />

        {/* ========================================================= */}
        {/* 5. COMPLIANCE NOTICE                                      */}
        {/* ========================================================= */}
        <section className="bg-[#F6F8FC] text-trl-muted py-10 sm:py-12 px-4 sm:px-6 border-t border-trl-black/[0.05]">
          <div className="max-w-4xl mx-auto text-center">
            <p className="about-fade text-xs leading-relaxed">
              <strong className="text-trl-black font-semibold">Research Use Only (RUO):</strong> Products are for
              in-vitro laboratory research only, never for human or animal use. The discount is open to qualified
              researchers aged 21+ and covers one order per approved request. Questions about a request?{" "}
              <a href="/contact-us" className="text-trl-tealDark font-semibold underline underline-offset-2 hover:text-trl-black inline-flex items-center gap-1">
                Message support
                <ArrowRight className="w-3 h-3" />
              </a>
              .
            </p>
          </div>
        </section>
      </AboutPageAnimator>

      <Footer />
    </main>
  );
}
