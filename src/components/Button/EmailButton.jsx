import { FaEnvelope } from "react-icons/fa";

const EmailButton = ({ href }) => {
  return (
    <a
      href={href}
      target="_blank"
      className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-400 hover:text-lime-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300 sm:text-base"
    >
      <FaEnvelope className="text-lg" aria-hidden="true" />
     Send on Email
    </a>
  );
};

export default EmailButton;
