import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-neutral-500 text-sm">
        <div className="mb-6 md:mb-0">
          © 2026 TMS - Task Management System. All rights reserved.
        </div>
        <div className="flex items-center space-x-10">
          <a
            target="_blank"
            href="https://github.com/gritik418"
            className="hover:text-white transition-colors"
          >
            <FaGithub size={24} />
          </a>

          <a
            target="_blank"
            href="https://www.linkedin.com/in/ritik-gupta-849680251/"
            className="hover:text-white transition-colors"
          >
            <FaLinkedinIn size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
