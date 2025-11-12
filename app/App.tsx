"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type LeadFormData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  contactMethod: "call" | "text" | "email";
  message: string;
};

type WifiPlan = {
  speed: string;
  price: string;
  description: string;
  features: string[];
};

type MobilePlan = {
  data: string;
  price: string;
  description: string;
  bestValue?: boolean;
};

const wifiPlans: WifiPlan[] = [
  {
    speed: "300 Mbps WiFi",
    price: "$30/mo",
    description: "Perfect for smaller households that want Astound's Price for Life guarantee.",
    features: [
      "Reliable whole-home WiFi that outperforms 5G home internet.",
      "No contracts, no surprise rate hikes—ever.",
      "Eligible for up to a $400 Astound gift card when bundled with mobile.",
    ],
  },
  {
    speed: "1 Gig WiFi",
    price: "$40/mo",
    description: "Our most popular speed for families who stream, game, and work from home.",
    features: [
      "Real people. Local support. 24/7 assistance when you need it.",
      "Consistently fast uploads and downloads for the whole family.",
      "Lock in your Astound WiFi price forever with the Price for Life guarantee.",
    ],
  },
  {
    speed: "1.5 Gig WiFi",
    price: "$60/mo",
    description: "Premium performance for power users, smart homes, and serious gamers.",
    features: [
      "Ultra-low latency keeps smart homes and gaming rigs running smoothly.",
      "Price stays the same for life—ditch the annual negotiations.",
      "Add Astound Mobile for even more savings and rewards.",
    ],
  },
];

const mobilePlans: MobilePlan[] = [
  {
    data: "1.5 GB",
    price: "$15/mo",
    description: "Shareable by-the-gig data for light users or backup lines.",
  },
  {
    data: "3 GB",
    price: "$20/mo",
    description: "Great for casual streamers and social scrollers who want reliable LTE coverage.",
  },
  {
    data: "Unlimited",
    price: "$25/mo",
    description: "Mix and match unlimited lines—no contract, no surprise fees.",
    bestValue: true,
  },
  {
    data: "Unlimited+",
    price: "$40/mo",
    description: "Our most data with premium hotspot usage and priority speeds when it matters most.",
  },
];

const initialFormState: LeadFormData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  contactMethod: "call",
  message: "",
};

export default function App() {
  const [formData, setFormData] = useState<LeadFormData>(initialFormState);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleInputChange =
    (field: keyof LeadFormData) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFormData((previous) => ({
        ...previous,
        [field]: value,
      }));
    };

  const handleContactMethodChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setFormData((previous) => ({
      ...previous,
      contactMethod: event.target.value as LeadFormData["contactMethod"],
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please provide your name, email, and phone number so Justin can reach you.");
      return;
    }

    setStatus("success");
    setErrorMessage(null);
    setFormData(initialFormState);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="relative overflow-hidden bg-gradient-to-br from-[#1a0c45] via-[#2d0a74] to-[#0d6ed1]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)] opacity-70"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 pt-20 md:flex-row md:items-center md:pt-28">
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Astound Internet + Mobile</p>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Your Price. Forever.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-100">
              Lock in Astound&apos;s WiFi Price for Life guarantee and bundle with Astound Mobile for even more savings.
              Real people, local support, and the reliability you expect without ever worrying about a rate hike.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-8 py-3 text-base font-semibold text-slate-900 shadow-lg shadow-cyan-900/40 transition hover:bg-white"
                href="#quote"
              >
                Get Your Custom Quote
              </a>
              <div className="rounded-full border border-white/25 px-6 py-3 text-sm text-slate-100">
                Up to a <span className="font-semibold text-white">$400 gift card</span> when you bundle internet + mobile.
              </div>
            </div>
            <div className="mt-10 grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm backdrop-blur">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="font-semibold uppercase tracking-widest text-cyan-200">Price for Life Guarantee</div>
                <div className="text-white">11x WINNER Best Internet* · PC Mag Readers&apos; Choice ISP</div>
              </div>
              <p className="text-slate-100">
                Switch from 5G home internet and keep your rate for good. No fine print, no surprise increases—just fiber-powered
                speeds backed by local experts like Justin Chambers in Bethlehem, PA.
              </p>
            </div>
          </div>
          <div className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200">Contact Justin Directly</p>
                <p className="mt-4 text-3xl font-semibold text-white">Justin Chambers</p>
                <p className="text-base text-slate-100">Residential Account Representative</p>
              </div>
              <div className="space-y-3 text-sm text-slate-100">
                <p className="font-medium text-white">C: 484.522.5108</p>
                <p className="font-medium text-white">F: 610.438.3727</p>
                <p>2124 Avenue C · Bethlehem, PA 18017</p>
                <p>Text Justin for exclusive local offers or scan to refer a friend—he&apos;ll handle the rest.</p>
                <p className="text-cyan-100">justin.chambers@astound.com</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-xs text-slate-300">
                Serving the Greater Lehigh Valley with lightning-fast internet and customizable mobile plans. Ask about specials for
                new movers, streaming bundles, and small business solutions.
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-24">
        <section className="space-y-12" id="wifi">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Lock in Your WiFi Price Forever</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Fiber-fast internet without the 5G headaches.</h2>
            <p className="mt-4 text-lg text-slate-200">
              Choose the speed that fits your household today and keep it at the same price for life. Bundle with Astound Mobile and
              earn up to a $400 gift card while enjoying local support that picks up the phone.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {wifiPlans.map((plan) => (
              <article
                key={plan.speed}
                className="group flex flex-col gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/60 to-slate-950 p-6 shadow-2xl shadow-slate-950/30 transition hover:-translate-y-1 hover:border-cyan-400/60"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Price for Life</p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{plan.speed}</h3>
                  <p className="mt-2 text-lg font-bold text-cyan-200">{plan.price}</p>
                  <p className="mt-3 text-sm text-slate-200">{plan.description}</p>
                </div>
                <ul className="space-y-2 text-sm text-slate-200">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-xs font-semibold text-cyan-200">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2 text-sm font-medium text-cyan-100">Ask Justin about same-day install availability.</div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-white/10 bg-slate-900/60 p-10 shadow-xl shadow-slate-950/30 md:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Why Astound</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Real support. Real savings. Zero hassle.</h2>
            <p className="text-lg text-slate-200">
              Swap unreliable 5G home internet for fiber-backed WiFi and flexible mobile lines. With Justin as your personal point of
              contact, you&apos;ll never have to sit on hold or negotiate a promo rate again.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm font-semibold text-cyan-200">Local Expertise</p>
                <p className="mt-2 text-sm text-slate-100">Based in Bethlehem, Justin brings concierge-level service to every installation.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm font-semibold text-cyan-200">Bundle &amp; Save</p>
                <p className="mt-2 text-sm text-slate-100">Combine internet + mobile for the best pricing, rewards, and a $400 gift card.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm font-semibold text-cyan-200">No Contracts</p>
                <p className="mt-2 text-sm text-slate-100">Keep the same rate without being tied to a term agreement or hidden fees.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
                <p className="text-sm font-semibold text-cyan-200">Switch-Friendly</p>
                <p className="mt-2 text-sm text-slate-100">We&apos;ll help you break up with your old provider and schedule installation fast.</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-6 rounded-3xl border border-white/5 bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/20 p-8 text-slate-100">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200">Switch Today</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">Ditch 5G home internet or the cable guys.</h3>
            </div>
            <p className="text-sm text-slate-200">
              Justin will build a package that fits your home, answer every question, and make sure your installation is scheduled at
              the perfect time. Ask about seasonal promos, referral bonuses, and Smart Home add-ons.
            </p>
            <div className="space-y-3 text-sm">
              <p className="font-semibold text-white">Call or Text: 484.522.5108</p>
              <p>Email: justin.chambers@astound.com</p>
              <p>Office: 610.438.3727 · Fax: 610.438.3727</p>
            </div>
          </div>
        </section>

        <section className="space-y-12" id="mobile">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Astound Mobile</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Freedom to build. Freedom to save.</h2>
            <p className="mt-4 text-lg text-slate-200">
              You&apos;re in control. Mix and match lines anytime with flexible pricing that suits every family member. No contract, no
              activation fee, no data plan change fee, and no phone purchase requirement.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {mobilePlans.map((plan) => (
              <article
                key={plan.data}
                className={`flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-sm shadow-lg shadow-slate-950/30 transition hover:-translate-y-1 hover:border-cyan-400/60 ${
                  plan.bestValue ? "relative overflow-hidden" : ""
                }`}
              >
                {plan.bestValue ? (
                  <div className="absolute right-5 top-5 rounded-full bg-cyan-400 px-3 py-1 text-xs font-semibold text-slate-900">
                    Best Value
                  </div>
                ) : null}
                <div>
                  <h3 className="text-xl font-semibold text-white">{plan.data} Plan</h3>
                  <p className="mt-2 text-lg font-bold text-cyan-200">{plan.price}</p>
                </div>
                <p className="text-slate-200">{plan.description}</p>
                <ul className="mt-auto space-y-2 text-slate-200">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-[10px] font-semibold text-cyan-200">
                      ✓
                    </span>
                    <span>Unlimited talk &amp; text on America&apos;s most reliable networks.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-[10px] font-semibold text-cyan-200">
                      ✓
                    </span>
                    <span>Multi-line savings on one simple bill—ask Justin to build your mix.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-[10px] font-semibold text-cyan-200">
                      ✓
                    </span>
                    <span>Switch &amp; save in minutes—keep your number and phones.</span>
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-12 rounded-3xl border border-white/10 bg-slate-900/60 p-10 shadow-xl shadow-slate-950/30 md:grid-cols-[1.1fr_1fr]" id="quote">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Let&apos;s Build Your Bundle</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Request a personalized quote from Justin.</h2>
            <p className="text-lg text-slate-200">
              Fill out the form and Justin will reach out within one business day to confirm the best internet and mobile plan for your
              household. Prefer texting? Select it below and we&apos;ll start the conversation there.
            </p>
            <div className="space-y-4 text-sm text-slate-200">
              <div className="flex gap-3">
                <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-base font-semibold text-cyan-200">
                  1
                </span>
                <p>Tell us about your home and how you use the internet today.</p>
              </div>
              <div className="flex gap-3">
                <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-base font-semibold text-cyan-200">
                  2
                </span>
                <p>We&apos;ll prepare a customized package, including current promotions and gift card details.</p>
              </div>
              <div className="flex gap-3">
                <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-base font-semibold text-cyan-200">
                  3
                </span>
                <p>Pick your installation window and enjoy Astound&apos;s Price for Life guarantee.</p>
              </div>
            </div>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm">
                <span className="text-slate-200">Full Name *</span>
                <input
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"
                  value={formData.name}
                  onChange={handleInputChange("name")}
                  type="text"
                  placeholder="Jane Doe"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="text-slate-200">Email *</span>
                <input
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"
                  value={formData.email}
                  onChange={handleInputChange("email")}
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="text-slate-200">Phone *</span>
                <input
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"
                  value={formData.phone}
                  onChange={handleInputChange("phone")}
                  type="tel"
                  placeholder="484-555-1234"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="text-slate-200">Service Address</span>
                <input
                  className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"
                  value={formData.address}
                  onChange={handleInputChange("address")}
                  type="text"
                  placeholder="123 Main Street, Bethlehem PA"
                />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-200">Preferred Contact Method</span>
              <select
                className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"
                value={formData.contactMethod}
                onChange={handleContactMethodChange}
              >
                <option value="call">Phone Call</option>
                <option value="text">Text Message</option>
                <option value="email">Email</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-200">Anything else we should know?</span>
              <textarea
                className="min-h-[120px] rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"
                value={formData.message}
                onChange={handleInputChange("message")}
                placeholder="Tell us about your current provider, streaming habits, or smart home setup."
              />
            </label>
            <button
              className="inline-flex w-full items-center justify-center rounded-xl bg-cyan-300 px-6 py-3 text-base font-semibold text-slate-900 transition hover:bg-white"
              type="submit"
            >
              Request My Quote
            </button>
            {status === "success" ? (
              <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                Thank you! Justin will reach out shortly with your personalized quote and the latest promotions.
              </p>
            ) : null}
            {status === "error" && errorMessage ? (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{errorMessage}</p>
            ) : null}
          </form>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-slate-950/80 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Astound Broadband. Justin Chambers · Residential Account Representative · Bethlehem, PA.
          </p>
          <p className="max-w-xl text-left sm:text-right">
            *PCMag Readers&apos; Choice award data referenced from publicly available reporting. Offers subject to qualification and
            availability. Gift card amount varies by package. Contact Justin for complete details.
          </p>
        </div>
      </footer>
    </div>
  );
}
