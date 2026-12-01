import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = ({href}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/cta inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-lime-400 px-6 py-3 text-sm font-bold text-emerald-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300 sm:text-base"
    >
      <FaWhatsapp className="text-xl" aria-hidden="true" />
      Chat on WhatsApp
    </a>
  );
};

export default WhatsAppButton;
