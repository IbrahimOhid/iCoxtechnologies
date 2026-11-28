import {
  FaRocket,
  FaBullseye,
  FaBolt,
  FaCalendarAlt,
  FaInfoCircle,
  FaTimes,
} from "react-icons/fa";
import {
  FaTiktok,
  FaGoogle,
  FaPinterestP,
  FaLinkedinIn,
} from "react-icons/fa6";
import GrowBrand from "../../components/GrowBrand/GrowBrand";
import OurClient from "../../components/OurClient/OurClient";

/*  Content (from the iCox Paid Advertising Services PDF)  */
const boosting = [
  {
    title: "Post Boosting",
    icon: FaRocket,
    text: "Give your best posts more reach, quickly and simply.",
    items: [
      "Selecting the right posts to boost",
      "Location, age and interest targeting",
      "Budget and duration planning",
      "Results summary after each boost",
    ],
  },
  {
    title: "Ad Campaign",
    icon: FaBullseye,
    text: "Full campaigns in Meta Ads Manager, built around one clear goal.",
    items: [
      "Goal setup: awareness, messages, leads or sales",
      "Custom and lookalike audiences",
      "Ad creative and copywriting",
      "Testing, pixel tracking and reports",
    ],
  },
];

const packages = [
  {
    no: "01",
    title: "Single Boosting or Campaign",
    icon: FaBolt,
    text: "One boost or one campaign for a specific goal.",
    items: [
      "Goal and audience planning",
      "One boost or one full campaign",
      "Monitoring while the ad runs",
      "Results report at the end",
    ],
    best: "an offer, an event, a launch or a single promotion.",
    dark: false,
  },
  {
    no: "02",
    title: "Monthly Boosting or Campaign",
    icon: FaCalendarAlt,
    text: "Ongoing advertising managed for you all month.",
    items: [
      "Monthly ad plan and budget split",
      "Multiple boosts and campaigns",
      "Continuous testing and optimization",
      "Monthly performance report",
    ],
    best: "steady growth, regular sales and ongoing brand visibility.",
    dark: true,
  },
];

const platforms = [
  {
    title: "TikTok Ads",
    icon: FaTiktok,
    text: "Short video ads that reach a young, highly engaged audience.",
    items: [
      "In-feed video ads",
      "Spark Ads from your own posts",
      "Audience and interest targeting",
    ],
    ideal: "Fashion, food, lifestyle, youth brands",
  },
  {
    title: "Google Ads",
    icon: FaGoogle,
    text: "Reach people at the moment they search for what you offer.",
    items: [
      "Search ads and keyword research",
      "Display and YouTube ads",
      "Call and website conversion tracking",
    ],
    ideal: "Services, clinics, hotels, local businesses",
  },
  {
    title: "Pinterest Ads",
    icon: FaPinterestP,
    text: "Visual ads that inspire people who are planning what to buy.",
    items: [
      "Promoted Pins and idea ads",
      "Product and catalogue ads",
      "Interest and keyword targeting",
    ],
    ideal: "Decor, fashion, food, travel, design",
  },
  {
    title: "LinkedIn Ads",
    icon: FaLinkedinIn,
    text: "Professional ads that reach decision-makers and businesses.",
    items: [
      "Sponsored content and message ads",
      "Job title and industry targeting",
      "Lead generation forms",
    ],
    ideal: "B2B services, recruitment, training",
  },
];

const steps = [
  {
    no: "01",
    title: "Goal",
    text: "We agree on what the ads should achieve.",
    bar: "bg-lime-400",
  },
  {
    no: "02",
    title: "Audience",
    text: "We define who to reach and set the budget.",
    bar: "bg-emerald-900",
  },
  {
    no: "03",
    title: "Launch",
    text: "Creative, copy and setup, ready for your approval.",
    bar: "bg-emerald-900",
  },
  {
    no: "04",
    title: "Optimize & Report",
    text: "We track results, improve and report back.",
    bar: "bg-emerald-900",
  },
];

/*  Small shared pieces  */
const SectionTitle = ({ eyebrow, children }) => (
  <div>
    <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">
      {eyebrow}
    </p>
    <h2 className="mt-2 text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
      {children}
    </h2>
    <span className="mt-3 block h-1.5 w-14 rounded-full bg-lime-400" />
  </div>
);

const Bullet = ({ dark }) => (
  <span
    className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${
      dark ? "bg-lime-400" : "border-2 border-lime-500 bg-lime-200"
    }`}
  />
);

const Rings = ({ className = "" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute ${className}`}
  >
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="pa-ring absolute inset-0 rounded-full border border-lime-400/30"
        style={{ animationDelay: `${i * 1.6}s` }}
      />
    ))}
    <span className="absolute inset-[30%] rounded-full border border-lime-400/20" />
  </div>
);

const Paid_Advertising = ({ onClose }) => {
  return (
    <div className="relative isolate w-full overflow-hidden bg-white text-emerald-950">
      {/* Light animations (disabled for reduced-motion users) */}
      <style>{`
        @keyframes pa-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes pa-drift   { from { transform: translate(0, 0) scale(1); } to { transform: translate(30px, -20px) scale(1.12); } }
        @keyframes pa-ring    { from { transform: scale(0.4); opacity: 0.8; } to { transform: scale(1); opacity: 0; } }
        .pa-fade-up { animation: pa-fade-up 0.8s ease-out backwards; }
        .pa-drift   { animation: pa-drift 9s ease-in-out infinite alternate; }
        .pa-ring    { animation: pa-ring 4.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .pa-fade-up, .pa-drift, .pa-ring { animation: none; } }
      `}</style>

      {/* COVER */}
      <header className="relative container-section isolate overflow-hidden bg-emerald-950">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:48px_48px] [-webkit-mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]" />
          <div className="pa-drift absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lime-400/20 blur-3xl" />
          <div
            className="pa-drift absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-green-400/20 blur-3xl"
            style={{ animationDelay: "-4s" }}
          />
        </div>
        <Rings className="-right-40 top-1/2 -z-10 h-[32rem] w-[32rem] -translate-y-1/2" />

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-lime-400 hover:text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime-300 active:scale-95 sm:right-6 sm:top-6"
          >
            <FaTimes />
          </button>
        )}

        <div className="mx-auto pb-10">
          <p
            className="pa-fade-up text-xs font-bold uppercase tracking-[0.3em] text-lime-400"
            style={{ animationDelay: "0.05s" }}
          >
            Service Package
          </p>
          <h1
            className="pa-fade-up mt-4 text-4xl font-black leading-[1.3] tracking-normal text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.15s" }}
          >
            Paid{" "}
            <span className="inline-block bg-gradient-to-r from-lime-300 to-lime-400 bg-clip-text text-transparent">
              Advertising
            </span>
            <span className="block">Services</span>
          </h1>
          <p
            className="pa-fade-up mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg"
            style={{ animationDelay: "0.25s" }}
          >
            We plan, launch and manage ads that put your business in front of
            the right people, on Facebook and beyond.
          </p>
        </div>
      </header>

      <div className="mx-auto container-section space-y-16 sm:space-y-20">
        {/* BOOSTING & CAMPAIGNS */}
        <section>
          <SectionTitle eyebrow="Facebook & Instagram">
            Boosting &amp; Campaigns
          </SectionTitle>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {boosting.map(({ title, icon: Icon, text, items }) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-lime-400/60 hover:shadow-[0_28px_50px_-24px_rgba(6,78,59,0.45)] motion-reduce:transition-none sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-lime-400"
                />
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-950 text-2xl text-lime-300 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-emerald-950">
                    {title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  {text}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700 sm:text-base"
                    >
                      <Bullet />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* PACKAGES */}
        <section>
          <SectionTitle eyebrow="Packages">Choose your package</SectionTitle>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {packages.map(
              ({ no, title, icon: Icon, text, items, best, dark }) => (
                <div
                  key={no}
                  className={`group relative overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5 motion-reduce:transition-none sm:p-8 ${
                    dark
                      ? "bg-emerald-950 text-white ring-1 ring-lime-400/20"
                      : "border border-lime-200 bg-lime-50 hover:shadow-[0_28px_50px_-24px_rgba(6,78,59,0.35)]"
                  }`}
                >
                  {dark && (
                    <div
                      aria-hidden="true"
                      className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-lime-400/20 blur-3xl"
                    />
                  )}

                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p
                        className={`text-xs font-bold uppercase tracking-[0.25em] ${
                          dark ? "text-lime-400" : "text-emerald-700"
                        }`}
                      >
                        Package {no}
                      </p>
                      <h3
                        className={`mt-1 text-2xl font-extrabold tracking-tight ${
                          dark ? "text-white" : "text-emerald-950"
                        }`}
                      >
                        {title}
                      </h3>
                    </div>
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 ${
                        dark
                          ? "bg-lime-400 text-emerald-950"
                          : "bg-emerald-950 text-lime-300"
                      }`}
                    >
                      <Icon aria-hidden="true" />
                    </span>
                  </div>

                  <p
                    className={`relative mt-4 text-sm leading-7 sm:text-base ${
                      dark ? "text-white/75" : "text-slate-600"
                    }`}
                  >
                    {text}
                  </p>

                  <ul className="relative mt-4 space-y-2.5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-3 text-sm sm:text-base ${
                          dark ? "text-white/90" : "text-slate-700"
                        }`}
                      >
                        <Bullet dark={dark} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p
                    className={`relative mt-6 border-t border-dashed pt-4 text-sm leading-6 ${
                      dark
                        ? "border-white/25 text-white/80"
                        : "border-emerald-900/25 text-slate-700"
                    }`}
                  >
                    <strong
                      className={dark ? "text-lime-400" : "text-emerald-900"}
                    >
                      Best for:
                    </strong>{" "}
                    {best}
                  </p>
                </div>
              ),
            )}
          </div>
        </section>

        {/* OTHER PLATFORMS */}
        <section>
          <SectionTitle eyebrow="Other platforms">Beyond Facebook</SectionTitle>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {platforms.map(({ title, icon: Icon, text, items, ideal }) => (
              <div
                key={title}
                className="group flex flex-col rounded-3xl border border-l-4 border-emerald-900/10 border-l-lime-400 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-24px_rgba(6,78,59,0.45)] motion-reduce:transition-none sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-950 text-xl text-lime-300 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-emerald-950">
                    {title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                  {text}
                </p>
                <ul className="mt-3 space-y-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700 sm:text-base"
                    >
                      <Bullet />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  <p className="rounded-xl bg-lime-50 px-4 py-3 text-sm text-slate-700">
                    <strong className="text-emerald-900">Ideal for:</strong>{" "}
                    {ideal}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section>
          <SectionTitle eyebrow="Our process">How we work</SectionTitle>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ no, title, text, bar }) => (
              <div
                key={no}
                className="group rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"
              >
                <span className={`block h-1.5 w-full rounded-full ${bar}`} />
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                  Step {no}
                </p>
                <h3 className="mt-2 text-lg font-bold text-emerald-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>

          {/* Ad budget note */}
          <div className="mt-6 flex items-start gap-4 rounded-2xl border border-l-4 border-lime-200 border-l-lime-400 bg-lime-50 p-5 sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-950 text-lg text-lime-300">
              <FaInfoCircle aria-hidden="true" />
            </span>
            <p className="text-sm leading-7 text-slate-700 sm:text-base">
              <strong className="text-emerald-950">
                Your ad budget is separate.
              </strong>{" "}
              You pay the ad budget directly to the platform (Meta, TikTok,
              Google, Pinterest or LinkedIn). We add no markup to it.
            </p>
          </div>
        </section>
      </div>
      {/* CTA */}
      <GrowBrand />
      <OurClient />
    </div>
  );
};

export default Paid_Advertising;
