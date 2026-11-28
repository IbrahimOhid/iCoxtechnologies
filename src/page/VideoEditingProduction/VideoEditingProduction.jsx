import {
  FaVideo,
  FaPlay,
  FaClone,
  FaCut,
  FaBullhorn,
  FaFileAlt,
  FaBriefcase,
  FaCalendarCheck,
  FaTimes,
} from "react-icons/fa";
import { FaFacebookF, FaYoutube, FaInstagram, FaTiktok } from "react-icons/fa6";
import GrowBrand from "../../components/GrowBrand/GrowBrand";
import OurClient from "../../components/OurClient/OurClient";

/* ── Content (from the iCox Video Production Services PDF) ── */
const whatWeDo = [
  {
    title: "Video Shooting",
    icon: FaVideo,
    text: "On-location filming by our own team, with our own camera and phone equipment.",
    items: [
      "Concept and shot planning",
      "On-location and studio-style shoots",
      "Product, people and place coverage",
      "Interviews and on-camera talent",
      "Mobile and camera production",
    ],
  },
  {
    title: "Video Editing",
    icon: FaCut,
    text: "Polished, platform-ready edits from your footage or ours.",
    items: [
      "Cutting, pacing and storytelling",
      "Motion graphics and titles",
      "Color grading and audio cleanup",
      "Music, captions and subtitles",
      "Reels, YouTube and ad formats",
    ],
  },
];

const packages = [
  {
    no: "01",
    title: "Single Video",
    icon: FaPlay,
    text: "One complete video, planned, shot and edited for a specific goal.",
    items: [
      "Concept and script support",
      "One shoot session",
      "Full professional edit",
      "Music, captions and graphics",
      "Delivered in the format you need",
    ],
    best: "a product launch, a promo, an event or a company profile.",
    dark: false,
  },
  {
    no: "02",
    title: "Multiple Video",
    icon: FaClone,
    text: "A set of videos produced together, for steady content and better value.",
    items: [
      "Content plan for the full set",
      "Combined or scheduled shoot days",
      "Consistent style across all videos",
      "Reels, short and long formats",
      "Ready for regular posting",
    ],
    best: "monthly social media content, campaigns and ongoing brand videos.",
    dark: true,
  },
];

const categories = [
  {
    title: "Promotional",
    icon: FaBullhorn,
    text: "Short, high-impact videos that sell your product, offer or brand.",
    items: [
      "Product & offer promos",
      "Brand ads & social media reels",
      "Launch and campaign videos",
    ],
    ideal: "Shops, restaurants, resorts, new products",
  },
  {
    title: "Documentary",
    icon: FaFileAlt,
    text: "Story-driven films that show the real people and journey behind your work.",
    items: [
      "Brand & founder stories",
      "Interviews and voice-over",
      "Project and impact films",
    ],
    ideal: "Organizations, NGOs, institutions, brands",
  },
  {
    title: "Business",
    icon: FaBriefcase,
    text: "Professional videos that build trust with customers and partners.",
    items: [
      "Company profile & office tour",
      "Service explainers & testimonials",
      "Team and behind-the-scenes",
    ],
    ideal: "Companies, offices, clinics, real estate",
  },
  {
    title: "Event Shoot",
    icon: FaCalendarCheck,
    text: "Full coverage of your event, edited into highlights people want to share.",
    items: [
      "Corporate events & seminars",
      "Openings, launches & programs",
      "Highlight reels and full-length edits",
    ],
    ideal: "Openings, conferences, celebrations",
  },
];

const steps = [
  {
    no: "01",
    title: "Brief",
    text: "We understand your goal, audience and message.",
    bar: "bg-lime-400",
  },
  {
    no: "02",
    title: "Plan",
    text: "Concept, script and shot list, ready for your approval.",
    bar: "bg-emerald-900",
  },
  {
    no: "03",
    title: "Shoot",
    text: "Our team films on location with our own gear.",
    bar: "bg-emerald-900",
  },
  {
    no: "04",
    title: "Edit & Deliver",
    text: "Editing, your review and final files in every format you need.",
    bar: "bg-emerald-900",
  },
];

const formats = [
  { label: "Facebook & Reels (9:16)", icon: FaFacebookF },
  { label: "YouTube (16:9)", icon: FaYoutube },
  { label: "Instagram (1:1, 4:5)", icon: FaInstagram },
  { label: "TikTok", icon: FaTiktok },
];

/* ── Small shared pieces ───────────────────────────────── */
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
        className="vp-ring absolute inset-0 rounded-full border border-lime-400/30"
        style={{ animationDelay: `${i * 1.6}s` }}
      />
    ))}
    <span className="absolute inset-[30%] rounded-full border border-lime-400/20" />
  </div>
);

const VideoEditingProduction = ({ onClose }) => {
  return (
    <div className="relative isolate w-full overflow-hidden bg-white text-emerald-950">
      {/* Light animations (disabled for reduced-motion users) */}
      <style>{`
        @keyframes vp-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes vp-drift   { from { transform: translate(0, 0) scale(1); } to { transform: translate(30px, -20px) scale(1.12); } }
        @keyframes vp-ring    { from { transform: scale(0.4); opacity: 0.8; } to { transform: scale(1); opacity: 0; } }
        .vp-fade-up { animation: vp-fade-up 0.8s ease-out backwards; }
        .vp-drift   { animation: vp-drift 9s ease-in-out infinite alternate; }
        .vp-ring    { animation: vp-ring 4.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .vp-fade-up, .vp-drift, .vp-ring { animation: none; } }
      `}</style>

      {/* COVER */}
      <header className="relative container-section isolate overflow-hidden bg-emerald-950">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:48px_48px] [-webkit-mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]" />
          <div className="vp-drift absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lime-400/20 blur-3xl" />
          <div
            className="vp-drift absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-green-400/20 blur-3xl"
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
            className="vp-fade-up text-xs font-bold uppercase tracking-[0.3em] text-lime-400"
            style={{ animationDelay: "0.05s" }}
          >
            Service Catalogue
          </p>
          <h1
            className="vp-fade-up mt-4 text-4xl font-black leading-[1.3] tracking-normal text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.15s" }}
          >
            Video{" "}
            <span className="inline-block bg-gradient-to-r from-lime-300 to-lime-400 bg-clip-text text-transparent">
              Production
            </span>
            <span className="block">Services</span>
          </h1>
          <p
            className="vp-fade-up mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg"
            style={{ animationDelay: "0.25s" }}
          >
            From planning and shooting to editing and final delivery, we create
            videos that tell your story and grow your business.
          </p>
        </div>
      </header>

      <div className="mx-auto container-section space-y-16 sm:space-y-20">
        {/* WHAT WE DO */}
        <section>
          <SectionTitle eyebrow="What we do">
            Shooting &amp; Editing
          </SectionTitle>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {whatWeDo.map(({ title, icon: Icon, text, items }) => (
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

        {/* CATEGORIES */}
        <section>
          <SectionTitle eyebrow="Categories">Videos we create</SectionTitle>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {categories.map(({ title, icon: Icon, text, items, ideal }) => (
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

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-sm font-bold text-emerald-950">
              Delivered for
            </span>
            {formats.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-lime-200 bg-lime-50 px-4 py-2 text-xs font-bold text-emerald-900 sm:text-sm"
              >
                <Icon className="text-sm text-emerald-700" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </section>
      </div>
      {/* CTA */}
      <GrowBrand />
      <OurClient />
    </div>
  );
};

export default VideoEditingProduction;
