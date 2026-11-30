import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import Heading from "../Heading/Heading";
import ibrahimImg from "/images/mohammadIbrahim.webp";
import armanImg from "/images/arman.webp";

/* ── Team data ─────────────────────────────────────────────
   - `image` is optional (initials are shown when it is missing)
   - each social link is optional (only the ones you provide are shown)

   Fine-tune each photo (the frame is 3:4, the bottom ~35% sits under the name):
   - `imagePosition`: "x% y%" = which part of the photo stays visible.
       Head cut off at the top   -> lower the y value   (e.g. "50% 0%")
       Too much space above head -> raise the y value   (e.g. "50% 40%")
       Person off-centre         -> change x            (e.g. "35% 20%")
   - `imageZoom`: 1 = normal, 1.1–1.3 = bigger face / tighter crop */
export const teamMembers = [
  {
    id: 1,
    name: "Mohammad Ibrahim",
    role: "Co-Founder & Technical Director",
    image: ibrahimImg,
    imagePosition: "50% 15%",
    imageZoom: 1,
    socials: {
      facebook: "https://www.facebook.com/MohammadIbrahim.Programmer/",
      linkedin: "https://www.linkedin.com/in/mohammadibrahim/",
      whatsapp: "https://wa.me/8801317878615",
    },
  },
  {
    id: 2,
    name: "Sayed Newaz Arman",
    role: "Co-Founder & Creative Director",
    image: armanImg,
    imagePosition: "50% 15%",
    imageZoom: 1,
    socials: {
      facebook: "https://www.facebook.com/sayednewaz.arman.33",
      linkedin: "https://www.linkedin.com/in/sayed-newaz-arman/",
      whatsapp: "https://wa.me/8801317878615",
    },
  },
];

const socialIcons = [
  { key: "facebook", label: "Facebook", icon: FaFacebookF },
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedinIn },
  { key: "whatsapp", label: "WhatsApp", icon: FaWhatsapp },
];

// "Sayed Newaz Arman" -> "SA"
const getInitials = (name = "") => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
};

const OurTeam = ({ members = teamMembers }) => {
  return (
    <section
      id="team"
      className="container-section relative isolate overflow-hidden"
    >
      {/* Light animations (disabled for reduced-motion users) */}
      <style>{`
        @keyframes team-spin  { to { transform: rotate(360deg); } }
        @keyframes team-drift { from { transform: translate(0, 0) scale(1); } to { transform: translate(30px, -20px) scale(1.1); } }
        .team-spin  { animation: team-spin 50s linear infinite; }
        .team-drift { animation: team-drift 10s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .team-spin, .team-drift { animation: none; } }
      `}</style>

      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(6,78,59,0.08)_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="team-drift absolute -left-24 top-10 h-96 w-96 rounded-full bg-lime-300/25 blur-3xl" />
        <div
          className="team-drift absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-green-300/25 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div className="team-spin absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-dashed border-emerald-900/15" />
      </div>

      <div className="mx-auto max-w-7xl">
        <Heading
          title="Our Team"
          paragraph="Meet the People Behind iCox"
          description="Experienced, hands-on and passionate about technology, we work closely with every client to deliver exceptional digital results."
        />

        {/* Flex + justify-center keeps any number of members perfectly centered */}
        <div className="mt-14 flex flex-wrap justify-center gap-x-12 gap-y-16">
          {members.map(
            ({
              id,
              name,
              role,
              image,
              imagePosition = "50% 15%",
              imageZoom = 1,
              socials = {},
            }) => {
              const links = socialIcons.filter(({ key }) => socials[key]);

              return (
                <article
                  key={id}
                  className="group relative w-full max-w-sm pb-3 pr-3"
                >
                  {/* Offset gradient frame */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 left-3 top-3 rounded-b-[2rem] rounded-t-[999px] bg-gradient-to-br from-green-500 to-lime-400 transition-transform duration-500 group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 motion-reduce:transition-none"
                  />

                  {/* Photo (arch, 3:4) */}
                  <div className="relative aspect-[3/4] overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-emerald-950 ring-4 ring-white">
                    {image ? (
                      <img
                        src={image}
                        alt={`${name}, ${role}`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="h-full w-full select-none object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                        style={{
                          objectPosition: imagePosition,
                          transformOrigin: imagePosition,
                          scale: imageZoom,
                        }}
                      />
                    ) : (
                      <div className="flex h-full w-full items-start justify-center bg-gradient-to-b from-emerald-800 to-emerald-950 pt-[28%]">
                        <span
                          aria-hidden="true"
                          className="select-none text-8xl font-black tracking-tight text-lime-300/30"
                        >
                          {getInitials(name)}
                        </span>
                      </div>
                    )}

                    {/* Bottom fade for readability */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-emerald-950 via-emerald-900/80 to-transparent"
                    />

                    {/* Info: fixed-height block, so names and icons line up across cards */}
                    <div className="absolute inset-x-0 bottom-0 flex h-44 flex-col items-center px-6 pb-6 text-center">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold leading-tight tracking-tight text-white">
                          {name}
                        </h3>
                        <p className="mt-2 text-balance text-sm font-semibold leading-snug text-lime-300">
                          {role}
                        </p>
                      </div>

                      {links.length > 0 && (
                        <div className="flex justify-center gap-2.5">
                          {links.map(({ key, label, icon: Icon }) => (
                            <a
                              key={key}
                              href={socials[key]}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${name} on ${label}`}
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-base text-white ring-1 ring-white/25 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-400 hover:text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime-300"
                            >
                              <Icon aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
