import {
  FaBriefcase,
  FaShoppingCart,
  FaServer,
  FaSearch,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDesktop,
  FaLayerGroup,
  FaCode,
  FaLock,
  FaTimes,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMongoose,
} from "react-icons/si";
import GrowBrand from "../../components/GrowBrand/GrowBrand";
import OurClient from "../../components/OurClient/OurClient";

/*  Content */
const services = [
  {
    title: "Business & Portfolio Websites",
    icon: FaBriefcase,
    text: "Professional websites that build trust and present your company, your work or your personal brand.",
    items: [
      "Company, agency and portfolio websites",
      "Responsive layouts for mobile, tablet and desktop",
      "Contact forms and social media links",
      "Fast loading, clean and modern design",
    ],
  },
  {
    title: "E-commerce Websites",
    icon: FaShoppingCart,
    text: "Online stores that make it easy for customers to browse, order and pay.",
    items: [
      "Product catalogue and category pages",
      "Cart, checkout and order management",
      "Admin dashboard for products and orders",
      "Secure, scalable back end with database",
    ],
  },
  {
    title: "Domain, Hosting & SSL",
    icon: FaServer,
    text: "Everything needed to take your website live, set up and secured for you.",
    items: [
      "Domain name registration and setup",
      "Reliable hosting configuration",
      "SSL certificate for a secure https website",
      "Live deployment and launch checks",
    ],
  },
  {
    title: "SEO & 3 Months Free Support",
    icon: FaSearch,
    badge: "3 Months Free",
    text: "Get found on Google, and get help after launch at no extra cost.",
    items: [
      "On-page SEO: titles, meta tags and structure",
      "Speed and mobile optimization",
      "3 months of free support after launch",
      "Help with fixes and questions after launch",
    ],
  },
];

// `color` = each technology's official brand color
const builds = [
  {
    title: "Front-End Websites",
    icon: FaDesktop,
    text: "Fast, responsive and pixel-perfect websites built with core web technologies.",
    tech: [
      { name: "HTML", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", icon: FaCss3Alt, color: "#1572B6" },
      { name: "Bootstrap", icon: FaBootstrap, color: "#7952B3" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
    ],
    best: "business sites, portfolios and landing pages.",
    dark: false,
  },
  {
    title: "Full-Stack Web Applications",
    icon: FaLayerGroup,
    text: "Dynamic websites with a database, an API and an admin panel, powered by React, Node.js, Express and MongoDB.",
    tech: [
      { name: "React JS", icon: FaReact, color: "#61DAFB" },
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "Express JS", icon: SiExpress, color: "#000000" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", icon: SiMongoose, color: "#880000" },
    ],
    best: "e-commerce stores, dashboards and custom systems.",
    dark: true,
  },
];

const steps = [
  {
    no: "01",
    title: "Plan",
    text: "We learn your goals and audience, then agree on pages and features.",
    bar: "bg-lime-400",
  },
  {
    no: "02",
    title: "Design",
    text: "Layouts and visuals, ready for your approval.",
    bar: "bg-emerald-900",
  },
  {
    no: "03",
    title: "Develop",
    text: "We build and test everything for every screen size.",
    bar: "bg-emerald-900",
  },
  {
    no: "04",
    title: "Launch & Support",
    text: "Domain, hosting and SSL go live, with 3 months of free support.",
    bar: "bg-emerald-900",
  },
];

/*  Small shared pieces ─ */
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

const Bullet = () => (
  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-lime-500 bg-lime-200" />
);

const Rings = ({ className = "" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute ${className}`}
  >
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="wd-ring absolute inset-0 rounded-full border border-lime-400/30"
        style={{ animationDelay: `${i * 1.6}s` }}
      />
    ))}
    <span className="absolute inset-[30%] rounded-full border border-lime-400/20" />
  </div>
);

const WebsiteDesignDevelopment = ({ onClose }) => {
  return (
    <div className="relative isolate w-full overflow-hidden bg-white text-emerald-950">
      {/* Light animations (disabled for reduced-motion users) */}
      <style>{`
        @keyframes wd-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes wd-drift   { from { transform: translate(0, 0) scale(1); } to { transform: translate(30px, -20px) scale(1.12); } }
        @keyframes wd-ring    { from { transform: scale(0.4); opacity: 0.8; } to { transform: scale(1); opacity: 0; } }
        @keyframes wd-float   { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes wd-load    { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.9; } }
        .wd-fade-up { animation: wd-fade-up 0.8s ease-out backwards; }
        .wd-drift   { animation: wd-drift 9s ease-in-out infinite alternate; }
        .wd-ring    { animation: wd-ring 4.8s ease-out infinite; }
        .wd-float   { animation: wd-float 6s ease-in-out infinite; }
        .wd-load    { animation: wd-load 2.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .wd-fade-up, .wd-drift, .wd-ring, .wd-float, .wd-load { animation: none; } }
      `}</style>

      {/* COVER */}
      <header className="relative container-section isolate overflow-hidden bg-emerald-950">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:48px_48px] [-webkit-mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]" />
          <div className="wd-drift absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lime-400/20 blur-3xl" />
          <div
            className="wd-drift absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-green-400/20 blur-3xl"
            style={{ animationDelay: "-4s" }}
          />
        </div>
        <Rings className="-right-32 top-1/2 -z-10 hidden h-[32rem] w-[32rem] -translate-y-1/2 lg:block" />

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

        <div className="mx-auto flex  flex-col justify-between gap-16  pb-10 ">
          <div>
            <p
              className="smm-fade-up text-xs font-bold uppercase tracking-[0.3em] text-lime-400"
              style={{ animationDelay: "0.05s" }}
            >
              Service Package
            </p>
            <h1
              className="smm-fade-up mt-4 text-4xl font-black leading-[1.3] tracking-normal text-white sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.15s" }}
            >
              Website
              <span className="block bg-gradient-to-r from-lime-300 to-lime-400 bg-clip-text text-transparent">
                Design <span className="text-white">&</span> Development
              </span>
            </h1>
            <p
              className="wd-fade-up mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg"
              style={{ animationDelay: "0.25s" }}
            >
              From the first sketch to the final launch, we design and build
              fast, modern websites that look great, rank well and turn visitors
              into customers.
            </p>
          </div>

          {/* Browser mock-up */}
          {/* <div
            aria-hidden="true"
            className="wd-float relative mx-auto hidden w-full max-w-md lg:block"
          >
            <div className="rounded-2xl border border-white/15 bg-white/5 p-3 shadow-2xl shadow-black/30 backdrop-blur-md">
              <div className="flex items-center gap-1.5 px-2 pb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                <span className="ml-3 h-5 flex-1 rounded-full bg-white/10" />
              </div>
              <div className="space-y-4 rounded-xl bg-emerald-900/60 p-5">
                <div className="space-y-2.5">
                  <span className="block h-3 w-1/3 rounded bg-lime-400/80" />
                  <span className="block h-2 w-5/6 rounded bg-white/25" />
                  <span className="block h-2 w-2/3 rounded bg-white/15" />
                  <span className="mt-3 block h-7 w-24 rounded-full bg-lime-400" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="wd-load space-y-2 rounded-lg bg-white/10 p-3"
                      style={{ animationDelay: `${i * 0.5}s` }}
                    >
                      <span className="block h-6 w-6 rounded-md bg-lime-400/70" />
                      <span className="block h-1.5 w-full rounded bg-white/25" />
                      <span className="block h-1.5 w-2/3 rounded bg-white/15" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <span className="absolute -right-4 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-400 text-2xl text-emerald-950 shadow-lg shadow-lime-400/30">
              <FaCode />
            </span>
            <span className="absolute -bottom-5 -left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-emerald-950 shadow-lg">
              <FaLock className="text-emerald-600" /> https · SSL
            </span>
          </div> */}
        </div>
      </header>

      <div className="mx-auto container-section space-y-16 sm:space-y-20">
        {/* WHAT WE BUILD */}
        <section>
          <SectionTitle eyebrow="What we build">
            Websites for every goal
          </SectionTitle>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {services.map(({ title, icon: Icon, badge, text, items }) => (
              <div
                key={title}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-lime-400/60 hover:shadow-[0_28px_50px_-24px_rgba(6,78,59,0.45)] motion-reduce:transition-none sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 bg-lime-400"
                />

                {/* Icon + title (+ badge) */}
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-950 text-2xl text-lime-300 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold leading-snug text-emerald-950">
                      {title}
                    </h3>
                  </div>
                </div>

                {badge && (
                  <span className="mt-4 inline-block w-fit rounded-full bg-lime-400 px-3 py-1 text-xs font-bold text-emerald-950">
                    {badge}
                  </span>
                )}

                {/* min-h keeps the bullet lists starting at the same height in each row */}
                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base md:min-h-[3.5rem]">
                  {text}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700 sm:text-base"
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

        {/* TECHNOLOGY */}
        <section>
          <SectionTitle eyebrow="Technology">
            Built with the right tools
          </SectionTitle>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {builds.map(({ title, icon: Icon, text, tech, best, dark }) => (
              <div
                key={title}
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5 motion-reduce:transition-none sm:p-8 ${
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

                <div className="relative flex items-center justify-between gap-4">
                  <h3
                    className={`text-2xl font-extrabold tracking-tight ${
                      dark ? "text-white" : "text-emerald-950"
                    }`}
                  >
                    {title}
                  </h3>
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

                {/* flex-1 pushes the tiles and "Best for" to the bottom, so both cards line up */}
                <p
                  className={`relative mt-4 flex-1 text-sm leading-7 sm:text-base ${
                    dark ? "text-white/75" : "text-slate-600"
                  }`}
                >
                  {text}
                </p>

                {/* White tiles in both cards so the official brand colors show clearly */}
                <ul className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {tech.map(({ name, icon: TechIcon, color }) => (
                    <li
                      key={name}
                      className="group/tile flex min-h-[7rem] flex-col items-center justify-start gap-3 rounded-2xl border border-emerald-900/10 bg-white px-3 py-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-lime-400 hover:shadow-lg"
                    >
                      <span className="flex h-10 items-center justify-center">
                        <TechIcon
                          className="text-4xl transition-transform duration-300 group-hover/tile:scale-110"
                          style={{ color }}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-sm font-semibold leading-tight text-emerald-950">
                        {name}
                      </span>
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
        </section>
      </div>
      {/* CTA */}
      <GrowBrand />
      <OurClient />
    </div>
  );
};

export default WebsiteDesignDevelopment;
