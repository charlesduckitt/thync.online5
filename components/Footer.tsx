import React from "react";
import { LinkedInIcon } from "./icons/LinkedInIcon";
import { FacebookIcon } from "./icons/FacebookIcon";
import { TwitterIcon } from "./icons/TwitterIcon";
import { MailIcon } from "./icons/MailIcon";
import { PhoneIcon } from "./icons/PhoneIcon";

const SocialButton: React.FC<{ href: string; children: React.ReactNode }> = ({
  href,
  children,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-grey-100 neumorphic-shadow flex items-center justify-center text-gray-600 hover:text-blue-500 transition-all duration-300"
  >
    {children}
  </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 mt-12 py-10 px-4 neumorphic-shadow">
      <div className="container mx-auto text-center text-gray-600">
        <div className="flex justify-center space-x-4 mb-6">
          <SocialButton href="https://www.linkedin.com/in/thync/">
            <LinkedInIcon className="w-5 h-5" />
          </SocialButton>
          <SocialButton href="https://www.facebook.com/profile.php?id=61566979046806">
            <FacebookIcon className="w-5 h-5" />
          </SocialButton>
          <SocialButton href="https://x.com/ThyncPro">
            <TwitterIcon className="w-5 h-5" />
          </SocialButton>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-6 mb-6 text-xs">
          <a
            href="mailto:info@thync.online"
            className="flex items-center hover:text-blue-500 transition-colors"
          >
            <MailIcon className="w-4 h-4 mr-2" />
            info@thync.online
          </a>
          <a
            href="tel:+27603158358"
            className="flex items-center hover:text-blue-500 transition-colors"
          >
            <PhoneIcon className="w-4 h-4 mr-2" />
            +27 60 315 8358
          </a>
        </div>
        <div className="text-xs font-lexend">
          <p>
            &copy; {new Date().getFullYear()} Charles Duckitt. All Rights
            Reserved.
          </p>
          <p>Developer and Founder</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
