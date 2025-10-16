import React from "react";

interface HeroProps {
  imageUrl: string;
  title: React.ReactNode;
  subtitle?: string;
}

const Hero: React.FC<HeroProps> = ({ imageUrl, title, subtitle }) => {
  return (
    <div
      className="relative w-full h-[89vh] md:screen bg-cover bg-no-repeat bg-left md:bg-center"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className="absolute inset-0 flex flex-col justify-start items-end text-right pt-24 pr-16 md:pt-32 md:pr-24 text-gray-800">
        <h1 className="font-comfortaa text-3xl md:text-4xl uppercase tracking-wider mb-4 text-gray-800">
          {title}
        </h1>
        {subtitle && (
          <p className="font-lexend text-lg md:text-xl max-w-3xl">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default Hero;
