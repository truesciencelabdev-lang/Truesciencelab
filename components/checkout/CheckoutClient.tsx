"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { ArrowLeft, Loader2, Lock, Snowflake, ShieldCheck, X } from "lucide-react";

import { useCartStore, useCartSubtotal } from "@/lib/cart/store";
import { DEFAULT_COUNTRY } from "@/lib/shipping/constants";
import {
  createPayloadOrder,
  getActiveProcessingFees,
  getShippingMethods,
  verifyCoupon,
  type CreateOrderInput,
  type PaymentMethodOption,
  type ProcessingFeeOption,
  type ShippingMethodOption,
} from "@/app/(frontend)/checkout/actions";
import { safeProductImageUrl } from "@/lib/products/productImage";
import StripeCheckoutForm from "@/components/checkout/StripeCheckoutForm";
import Footer from "@/components/Footer";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

const addressSchema = z.object({
  line1: z.string().min(1, "Address is required"),
  line2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  postalCode: z.string().min(1, "ZIP / postal code is required"),
  country: z.string().min(1, "Country is required"),
});

const billingAddressSchema = z.object({
  line1: z.string().optional(),
  line2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
});

const checkoutSchema = z
  .object({
    guestEmail: z.email("Enter a valid email address"),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    phone: z.string().min(7, "Enter a valid phone number"),
    shippingAddress: addressSchema,
    billingSameAsShipping: z.boolean(),
    billingAddress: billingAddressSchema,
    researchAgreement: z.boolean().refine((val) => val === true, "You must confirm RUO terms to place an order"),
  })
  .superRefine((data, ctx) => {
    if (!data.billingSameAsShipping) {
      const fields: Array<keyof typeof data.billingAddress> = [
        "line1",
        "city",
        "state",
        "postalCode",
        "country",
      ];
      for (const field of fields) {
        if (!data.billingAddress?.[field]) {
          ctx.addIssue({
            code: "custom",
            message: "This field is required",
            path: ["billingAddress", field],
          });
        }
      }
    }
  });

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

// Full set kept intact so re-enabling any method later is a one-line change (drop `hidden: true`).
// Only non-hidden entries are shown to the customer in the payment-method picker below.
const ALL_PAYMENT_METHODS: Array<{
  value: PaymentMethodOption;
  label: string;
  description: string;
  hidden?: boolean;
}> = [
  { value: "zelle", label: "Zelle", description: "Direct payment with instant confirmation", hidden: true },
  { value: "venmo", label: "Venmo", description: "Quick mobile transfer to laboratory dispatch", hidden: true },
  { value: "cashapp", label: "Cash App", description: "Secure $Cashtag transfer", hidden: true },
  { value: "stripe_link", label: "Stripe", description: "Our team will contact you with a secure payment link" },
];

const PAYMENT_METHODS = ALL_PAYMENT_METHODS.filter((pm) => !pm.hidden);

const TRL_INPUT =
  "w-full h-11 px-4 rounded-xl border border-trl-black/10 bg-[#F6F8FC] focus:bg-white focus:border-trl-tealDark text-sm text-trl-black placeholder:text-trl-muted/60 focus:outline-none transition-colors";

function SectionCard({
  eyebrow,
  title,
  rightSlot,
  children,
}: {
  eyebrow?: string;
  title: string;
  rightSlot?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[24px] bg-white border border-trl-black/[0.07] shadow-[0_6px_22px_-12px_rgba(10,25,48,0.1)] p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="space-y-1">
          {eyebrow && (
            <span className="font-ui block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-trl-tealDark">
              {eyebrow}
            </span>
          )}
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.01em] text-trl-black">
            {title}
          </h2>
        </div>
        {rightSlot}
      </div>
      {children}
    </section>
  );
}

export default function CheckoutClient({ onOrderPlaced }: { onOrderPlaced?: () => void }) {
  const router = useRouter();
  const { data: session } = useSession();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartSubtotal();

  const [step, setStep] = useState<"details" | "payment">("details");
  const [shippingMethods, setShippingMethods] = useState<ShippingMethodOption[]>([]);
  const [selectedMethodName, setSelectedMethodName] = useState<string | null>(null);
  const [isLoadingShipping, setIsLoadingShipping] = useState(true);

  const [fees, setFees] = useState<ProcessingFeeOption[]>([]);
  const [selectedFeeIds, setSelectedFeeIds] = useState<string[]>([]);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    freeShipping: boolean;
  } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isVerifyingCoupon, setIsVerifyingCoupon] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodOption>("stripe_link");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      guestEmail: session?.user?.email || "",
      firstName: session?.user?.firstName || "",
      lastName: session?.user?.lastName || "",
      phone: "",
      shippingAddress: {
        line1: "",
        line2: "",
        city: "",
        state: "",
        postalCode: "",
        country: DEFAULT_COUNTRY,
      },
      billingSameAsShipping: true,
      billingAddress: {
        line1: "",
        line2: "",
        city: "",
        state: "",
        postalCode: "",
        country: DEFAULT_COUNTRY,
      },
      researchAgreement: true,
    },
  });

  const billingSameAsShipping = watch("billingSameAsShipping");
  const shippingCountry = watch("shippingAddress.country") || DEFAULT_COUNTRY;

  useEffect(() => {
    let cancelled = false;
    setIsLoadingShipping(true);
    getShippingMethods(shippingCountry, subtotal)
      .then((methods) => {
        if (cancelled) return;
        setShippingMethods(methods);
        setSelectedMethodName((current) => {
          if (current && methods.some((m) => m.method === current)) return current;
          return methods[0]?.method ?? null;
        });
      })
      .catch(() => {
        if (!cancelled) setShippingMethods([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingShipping(false);
      });
    return () => {
      cancelled = true;
    };
  }, [shippingCountry, subtotal]);

  useEffect(() => {
    getActiveProcessingFees()
      .then(setFees)
      .catch(() => setFees([]));
  }, []);

  const selectedShippingMethod = useMemo(
    () => shippingMethods.find((m) => m.method === selectedMethodName) ?? shippingMethods[0] ?? null,
    [shippingMethods, selectedMethodName]
  );

  const discount = appliedCoupon?.discount ?? 0;
  const subtotalAfterDiscount = Math.max(0, subtotal - discount);
  const shippingCost = appliedCoupon?.freeShipping ? 0 : selectedShippingMethod?.price ?? 0;

  const mandatoryFees = fees.filter((f) => !f.isOptional);
  const optionalFees = fees.filter((f) => f.isOptional);

  function feeAmount(fee: ProcessingFeeOption): number {
    return fee.type === "percentage" ? (subtotalAfterDiscount * fee.amount) / 100 : fee.amount;
  }

  const mandatoryFeeTotal = mandatoryFees.reduce((sum, f) => sum + feeAmount(f), 0);
  const optionalFeeTotal = optionalFees
    .filter((f) => selectedFeeIds.includes(f.id))
    .reduce((sum, f) => sum + feeAmount(f), 0);
  const feeTotal = mandatoryFeeTotal + optionalFeeTotal;

  const total = Math.max(0, subtotalAfterDiscount + shippingCost + feeTotal);

  async function handleApplyCoupon() {
    if (!couponInput.trim()) return;
    setIsVerifyingCoupon(true);
    setCouponError(null);
    try {
      const result = await verifyCoupon(couponInput, subtotal);
      if (result.valid) {
        setAppliedCoupon({ code: result.code, discount: result.discount, freeShipping: result.freeShipping });
        setCouponError(null);
      } else {
        setAppliedCoupon(null);
        setCouponError(result.message);
      }
    } catch {
      setCouponError("Could not verify coupon. Please try again.");
    } finally {
      setIsVerifyingCoupon(false);
    }
  }

  function handleRemoveCoupon() {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError(null);
  }

  function toggleOptionalFee(id: string) {
    setSelectedFeeIds((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );
  }

  function buildOrderInput(formData: CheckoutFormValues): Omit<CreateOrderInput, "paymentMethod"> {
    const shippingAddress = formData.shippingAddress;
    const billingAddress = formData.billingSameAsShipping
      ? formData.shippingAddress
      : {
          line1: formData.billingAddress?.line1 || "",
          line2: formData.billingAddress?.line2 || "",
          city: formData.billingAddress?.city || "",
          state: formData.billingAddress?.state || "",
          postalCode: formData.billingAddress?.postalCode || "",
          country: formData.billingAddress?.country || DEFAULT_COUNTRY,
        };

    return {
      items: useCartStore.getState().items.map((line) => ({
        productId: line.productId,
        variantSku: line.variantSku,
        variantTitle: line.variantTitle,
        quantity: line.quantity,
        priceSnapshot: line.priceSnapshot,
        productSnapshot: line.product,
      })),
      shippingAddress,
      billingAddress,
      shippingMethod: {
        method: selectedShippingMethod?.method || "Standard Shipping",
        price: shippingCost,
      },
      couponCode: appliedCoupon?.code || null,
      selectedFeeIds,
      guestEmail: formData.guestEmail,
      userId: session?.user?.id ?? null,
      customerFirstName: formData.firstName,
      customerLastName: formData.lastName,
      customerPhone: formData.phone,
    };
  }

  async function handlePlaceManualOrder(formData: CheckoutFormValues) {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const orderInput = buildOrderInput(formData);
      const result = await createPayloadOrder({ ...orderInput, paymentMethod });
      if (!result.ok) {
        setSubmitError(result.message);
        setIsSubmitting(false);
        return;
      }
      onOrderPlaced?.();
      useCartStore.getState().clear();
      router.push(`/order-confirmation/${result.orderId}`);
    } catch (err) {
      console.error("Failed to place order:", err);
      setSubmitError("Something went wrong while placing your order. Please try again.");
      setIsSubmitting(false);
    }
  }

  const [pendingOrderInput, setPendingOrderInput] = useState<Omit<CreateOrderInput, "paymentMethod"> | null>(
    null
  );

  const onContinueToPayment = handleSubmit(
    async (formData) => {
      setSubmitError(null);
      if (paymentMethod !== "stripe") {
        await handlePlaceManualOrder(formData);
        return;
      }
      setPendingOrderInput(buildOrderInput(formData));
      setStep("payment");
    },
    (formErrors) => {
      console.warn("Checkout validation errors:", formErrors);
      // Auto-scroll to the first invalid field so user gets immediate visual feedback
      const keys = Object.keys(formErrors);
      if (keys.length > 0) {
        const firstKey = keys[0];
        const el =
          document.querySelector(`[name="${firstKey}"]`) ||
          document.querySelector(`[name^="${firstKey}"]`) ||
          document.querySelector(`[name*="${firstKey}"]`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          (el as HTMLElement).focus?.();
        }
      }
    }
  );

  // Stripe Payment Step
  if (step === "payment" && paymentMethod === "stripe" && pendingOrderInput) {
    if (!stripePromise) {
      return (
        <div className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans flex items-center justify-center px-4 pt-24">
          <div className="bg-white border border-trl-black/[0.07] rounded-[24px] p-8 max-w-md text-center shadow-[0_6px_22px_-12px_rgba(10,25,48,0.1)]">
            <p className="text-sm text-trl-muted">
              Stripe is not configured. Please set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.
            </p>
          </div>
          <Footer />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans">
        <div className="trl-wash-page -mt-[68px] sm:-mt-[84px] pt-[132px] sm:pt-[164px] pb-16">
          <div className="px-4 sm:px-8 md:px-12 lg:px-16 max-w-4xl mx-auto">
            <button
              onClick={() => setStep("details")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 hover:bg-white border border-trl-black/10 text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-black transition-all shadow-2xs mb-7"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to checkout details
            </button>

            <span className="font-ui block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-trl-tealDark mb-2">
              True Science Lab · Secure Dispatch
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-trl-black mb-8">
              Payment
            </h1>

            <div className="rounded-[24px] bg-white border border-trl-black/[0.07] shadow-[0_18px_48px_-24px_rgba(10,25,48,0.18)] p-6 sm:p-10">
              <Elements
                stripe={stripePromise}
                options={{
                  mode: "payment",
                  amount: Math.max(50, Math.round(total * 100)),
                  currency: "usd",
                  appearance: { theme: "stripe" },
                }}
              >
                <StripeCheckoutForm amount={total} orderInput={pendingOrderInput} onOrderPlaced={onOrderPlaced} />
              </Elements>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const itemCount = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans antialiased">
      <div className="trl-wash-page -mt-[68px] sm:-mt-[84px] pt-[132px] sm:pt-[164px] pb-6">
        <div className="px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto">
          {/* EDITORIAL HEADER */}
          <div className="mb-8 sm:mb-10 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <span className="font-ui block text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-trl-tealDark mb-2">
                True Science Lab · Secure Dispatch
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-trl-black">
                Checkout
              </h1>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-trl-black/10 bg-white hover:bg-trl-tealSoft text-xs sm:text-sm font-semibold text-trl-black transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Continue shopping
            </Link>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-8 md:px-12 lg:px-16 pb-20 max-w-7xl mx-auto">
        <form
          onSubmit={onContinueToPayment}
          className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_440px] gap-6 lg:gap-8 items-start"
        >
          {/* ========================================================================= */}
          {/* LEFT COLUMN: INFORMATION, DELIVERY & PAYMENT                              */}
          {/* ========================================================================= */}
          <div className="flex flex-col gap-6">
            {/* 1. INFORMATION SECTION */}
            <SectionCard
              eyebrow="Step 1"
              title="Information"
              rightSlot={
                !session && (
                  <Link
                    href="/login?callbackUrl=/checkout"
                    className="text-xs text-trl-muted hover:text-trl-black transition-colors whitespace-nowrap pt-1"
                  >
                    Have an account? <span className="font-semibold text-trl-tealDark">Log in</span>
                  </Link>
                )
              }
            >
              {/* Personal Information */}
              <div className="mb-7">
                <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-black/60 mb-3">
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <input
                      type="text"
                      placeholder="First name"
                      className={TRL_INPUT}
                      {...register("firstName")}
                    />
                    {errors.firstName && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.firstName.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Last name"
                      className={TRL_INPUT}
                      {...register("lastName")}
                    />
                    {errors.lastName && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.lastName.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="Phone number"
                      className={TRL_INPUT}
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      className={TRL_INPUT}
                      {...register("guestEmail")}
                    />
                    {errors.guestEmail && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.guestEmail.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping Information */}
              <div>
                <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-black/60 mb-3">
                  Shipping Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <input
                      type="text"
                      placeholder="Country / Region"
                      className={TRL_INPUT}
                      {...register("shippingAddress.country")}
                    />
                    {errors.shippingAddress?.country && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.shippingAddress.country.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="City"
                      className={TRL_INPUT}
                      {...register("shippingAddress.city")}
                    />
                    {errors.shippingAddress?.city && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.shippingAddress.city.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Address line 1"
                      className={TRL_INPUT}
                      {...register("shippingAddress.line1")}
                    />
                    {errors.shippingAddress?.line1 && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.shippingAddress.line1.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Apartment, suite, unit (optional)"
                      className={TRL_INPUT}
                      {...register("shippingAddress.line2")}
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="State / Province"
                      className={TRL_INPUT}
                      {...register("shippingAddress.state")}
                    />
                    {errors.shippingAddress?.state && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.shippingAddress.state.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Zip / Postal code"
                      className={TRL_INPUT}
                      {...register("shippingAddress.postalCode")}
                    />
                    {errors.shippingAddress?.postalCode && (
                      <p className="text-xs text-red-600 mt-1 ml-1">{errors.shippingAddress.postalCode.message}</p>
                    )}
                  </div>
                </div>

                {/* Billing address checkbox */}
                <div className="mt-5">
                  <label className="inline-flex items-center gap-2.5 text-xs text-trl-muted cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="w-3.5 h-3.5 rounded border-trl-black/20 accent-trl-tealDark cursor-pointer"
                      {...register("billingSameAsShipping")}
                    />
                    <span>Billing address same as shipping</span>
                  </label>
                </div>

                {/* Billing Address Details if unchecked */}
                {!billingSameAsShipping && (
                  <div className="mt-5 p-4 sm:p-5 rounded-2xl border border-trl-black/[0.08] bg-[#F6F8FC]">
                    <h4 className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-black/60 mb-3">
                      Billing Address
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Billing address"
                          className={TRL_INPUT.replace("bg-[#F6F8FC]", "bg-white")}
                          {...register("billingAddress.line1")}
                        />
                        {errors.billingAddress?.line1 && (
                          <p className="text-xs text-red-600 mt-1 ml-1">{errors.billingAddress.line1.message}</p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Apartment, suite (optional)"
                          className={TRL_INPUT.replace("bg-[#F6F8FC]", "bg-white")}
                          {...register("billingAddress.line2")}
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="City"
                          className={TRL_INPUT.replace("bg-[#F6F8FC]", "bg-white")}
                          {...register("billingAddress.city")}
                        />
                        {errors.billingAddress?.city && (
                          <p className="text-xs text-red-600 mt-1 ml-1">{errors.billingAddress.city.message}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="State"
                          className={TRL_INPUT.replace("bg-[#F6F8FC]", "bg-white")}
                          {...register("billingAddress.state")}
                        />
                        {errors.billingAddress?.state && (
                          <p className="text-xs text-red-600 mt-1 ml-1">{errors.billingAddress.state.message}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="ZIP / Postal code"
                          className={TRL_INPUT.replace("bg-[#F6F8FC]", "bg-white")}
                          {...register("billingAddress.postalCode")}
                        />
                        {errors.billingAddress?.postalCode && (
                          <p className="text-xs text-red-600 mt-1 ml-1">{errors.billingAddress.postalCode.message}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Country"
                          className={TRL_INPUT.replace("bg-[#F6F8FC]", "bg-white")}
                          {...register("billingAddress.country")}
                        />
                        {errors.billingAddress?.country && (
                          <p className="text-xs text-red-600 mt-1 ml-1">{errors.billingAddress.country.message}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </SectionCard>

            {/* 2. DELIVERY SECTION */}
            <SectionCard eyebrow="Step 2" title="Delivery">
              {isLoadingShipping ? (
                <div className="flex items-center gap-2 py-4 text-xs text-trl-muted">
                  <Loader2 className="w-4 h-4 animate-spin text-trl-tealDark" />
                  Calculating courier options…
                </div>
              ) : (
                <div className="space-y-2.5">
                  {shippingMethods.map((method) => {
                    const isFree = appliedCoupon?.freeShipping && !method.isInternational;
                    const displayPrice = isFree ? 0 : method.price;
                    const isSelected = selectedMethodName === method.method;
                    return (
                      <label
                        key={method.method}
                        className={`flex items-center justify-between gap-3 py-3.5 px-4 rounded-2xl border cursor-pointer select-none transition-colors ${
                          isSelected
                            ? "border-trl-tealDark bg-trl-tealSoft/50"
                            : "border-trl-black/[0.08] bg-white hover:bg-[#F6F8FC]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shippingMethodOption"
                            className="w-4 h-4 accent-trl-tealDark cursor-pointer"
                            checked={isSelected}
                            onChange={() => setSelectedMethodName(method.method)}
                          />
                          <div>
                            <span className="text-sm font-semibold text-trl-black">
                              {method.method}
                            </span>
                            {method.estimatedDays && (
                              <p className="text-[11px] text-trl-muted">
                                Delivery within {method.estimatedDays} business day{method.estimatedDays === 1 ? "" : "s"}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="text-xs font-bold text-trl-black shrink-0">
                          {displayPrice === 0 ? "Free" : `$${displayPrice.toFixed(2)}`}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </SectionCard>

            {/* 3. OPTIONAL ADD-ONS (IF CONFIGURED) */}
            {optionalFees.length > 0 && (
              <SectionCard title="Laboratory Add-ons">
                <div className="space-y-2.5">
                  {optionalFees.map((fee) => {
                    const isSelected = selectedFeeIds.includes(fee.id);
                    return (
                      <label
                        key={fee.id}
                        className={`flex items-center justify-between gap-3 py-3 px-4 rounded-2xl border cursor-pointer select-none transition-colors ${
                          isSelected
                            ? "border-trl-tealDark bg-trl-tealSoft/50"
                            : "border-trl-black/[0.08] bg-white hover:bg-[#F6F8FC]"
                        }`}
                      >
                        <span className="flex items-center gap-3 text-sm font-medium text-trl-black">
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded accent-trl-tealDark cursor-pointer"
                            checked={isSelected}
                            onChange={() => toggleOptionalFee(fee.id)}
                          />
                          {fee.name}
                        </span>
                        <span className="text-xs font-bold text-trl-black shrink-0">
                          {fee.type === "percentage" ? `${fee.amount}%` : `$${fee.amount.toFixed(2)}`}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </SectionCard>
            )}

            {/* 4. PAYMENT SECTION */}
            <SectionCard eyebrow="Step 3" title="Payment">
              <div className="space-y-2.5 mb-6">
                {PAYMENT_METHODS.map((pm) => {
                  const isSelected = paymentMethod === pm.value;
                  return (
                    <label
                      key={pm.value}
                      className={`flex items-center justify-between gap-3 py-3.5 px-4 rounded-2xl border cursor-pointer select-none transition-colors ${
                        isSelected
                          ? "border-trl-tealDark bg-trl-tealSoft/50"
                          : "border-trl-black/[0.08] bg-white hover:bg-[#F6F8FC]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethodSelection"
                          className="w-4 h-4 accent-trl-tealDark cursor-pointer"
                          checked={isSelected}
                          onChange={() => setPaymentMethod(pm.value)}
                        />
                        <div>
                          <p className="text-sm font-semibold text-trl-black">
                            {pm.label}
                          </p>
                          <p className="text-[11px] text-trl-muted">
                            {pm.description}
                          </p>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Research agreement checkbox */}
              <div className="mb-6">
                <label className="flex items-start gap-2.5 text-xs text-trl-muted cursor-pointer select-none">
                  <input
                    type="checkbox"
                    {...register("researchAgreement")}
                    className="w-3.5 h-3.5 mt-0.5 rounded border-trl-black/20 accent-trl-tealDark cursor-pointer"
                  />
                  <span>
                    I confirm that all items are ordered strictly for laboratory in-vitro research use only (RUO) and agree to data processing policies.
                  </span>
                </label>
                {errors.researchAgreement && (
                  <p className="text-xs text-red-600 mt-1 ml-1">{errors.researchAgreement.message}</p>
                )}
              </div>

              {/* Validation errors summary near the button */}
              {Object.keys(errors).length > 0 && (
                <div className="flex items-center gap-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
                  Please complete the required details above before placing your order.
                </div>
              )}

              {submitError && (
                <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
                  {submitError}
                </div>
              )}

              {/* PAY AND PLACE ORDER BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="trl-pill w-full h-13 py-4 rounded-full bg-trl-black hover:bg-trl-navy disabled:opacity-60 text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing order…</span>
                  </>
                ) : paymentMethod === "stripe" ? (
                  "Continue to payment"
                ) : (
                  "Pay and place order"
                )}
              </button>
            </SectionCard>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: SHOPPING BAG & ORDER SUMMARY                                */}
          {/* ========================================================================= */}
          <div className="lg:sticky lg:top-28 rounded-[24px] bg-white border border-trl-black/[0.07] shadow-[0_6px_22px_-12px_rgba(10,25,48,0.1)] p-5 sm:p-7">
            <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.01em] text-trl-black pb-4 mb-4 border-b border-trl-black/[0.07]">
              Shopping Bag ({itemCount})
            </h2>

            {/* Item List with Dividers & Portrait Thumbnails */}
            <div className="divide-y divide-trl-black/[0.06] border-b border-trl-black/[0.07] max-h-[380px] overflow-y-auto pr-1">
              {items.map((line) => (
                <div key={line.lineId} className="py-4 flex gap-4 items-center justify-between">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-18 sm:w-16 sm:h-20 shrink-0 bg-[#F6F8FC] rounded-xl border border-trl-black/[0.07] overflow-hidden flex items-center justify-center relative">
                      {line.product.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={safeProductImageUrl(line.product.imageUrl)}
                          alt={line.product.name}
                          className="w-full h-full max-h-full max-w-full object-contain p-1"
                        />
                      ) : (
                        <span className="text-[9px] text-trl-muted font-mono">VIAL</span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-trl-black truncate">
                        {line.product.name}
                      </p>
                      <div className="text-[11px] text-trl-muted space-y-0.5 mt-0.5">
                        {line.variantTitle && <p>Size: {line.variantTitle}</p>}
                        <p>Quantity: {line.quantity}</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs sm:text-sm font-bold text-trl-black">
                      ${(line.priceSnapshot * line.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Promocode Input Row */}
            <div className="py-4 border-b border-trl-black/[0.07]">
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-trl-tealSoft rounded-full px-4 py-2.5 text-xs">
                  <span className="text-trl-black font-medium">
                    Code <strong className="font-bold">{appliedCoupon.code}</strong> applied (-${appliedCoupon.discount.toFixed(2)})
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="text-trl-black/60 hover:text-trl-black ml-2 shrink-0"
                    aria-label="Remove coupon"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promocode"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 h-10 bg-[#F6F8FC] border border-trl-black/10 focus:bg-white focus:border-trl-tealDark rounded-full px-4 text-xs text-trl-black placeholder:text-trl-muted/60 focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={isVerifyingCoupon}
                    className="px-5 h-10 rounded-full bg-trl-black hover:bg-trl-navy disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                  >
                    {isVerifyingCoupon ? "…" : "Apply"}
                  </button>
                </div>
              )}
              {couponError && <p className="text-xs text-red-600 mt-1.5 ml-1">{couponError}</p>}
            </div>

            {/* Cost Breakdown */}
            <div className="py-4 space-y-2.5 text-xs text-trl-muted border-b border-trl-black/[0.07]">
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-trl-black font-semibold">
                  {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span className="font-semibold">-${discount.toFixed(2)}</span>
                </div>
              )}

              {feeTotal > 0 && (
                <div className="flex justify-between">
                  <span>Processing / Fees</span>
                  <span className="text-trl-black font-semibold">${feeTotal.toFixed(2)}</span>
                </div>
              )}
            </div>

            {/* Total Row */}
            <div className="pt-4 flex items-baseline justify-between text-trl-black">
              <span className="text-sm font-semibold uppercase tracking-wider">Total:</span>
              <span className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.01em]">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Trust Assurance Bar */}
            <div className="mt-6 pt-4 border-t border-trl-black/[0.07] flex flex-wrap items-center gap-x-3 gap-y-2 text-[10.5px] font-semibold text-trl-muted">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-trl-tealDark" /> Encrypted Checkout
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-trl-tealDark" /> RUO Verified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Snowflake className="w-3.5 h-3.5 text-trl-tealDark" /> Cold-Chain Transit
              </span>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
}
