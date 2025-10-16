import React from "react";
import Hero from "../components/Hero";
import homehero from "../assets/home-hero.webp";
import whatwedo from "../assets/whatwedo.webp";

const HomePage: React.FC = () => {
  return (
    <div>
      <Hero
        imageUrl={homehero}
        title="Strategic Digital Engineering"
        subtitle="For Businesses That Refuse Mediocrity"
      />

      {/* Main content section with a white background and generous whitespace */}
      <div className="bg-white py-24 sm:py-32">
        <div className="container mx-auto px-4">
          {/* Section 1: A two-column layout with text and the feature image */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left Column: The introductory text */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">
                A System of Influence, Capacity, and Trust.
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Your digital presence isn’t just another URL. With over two
                  decades mastering both the technical and strategic
                  frontiers—from complex platforms and integrations to workflow
                  automations—we engineer solutions that are precise, resilient,
                  and built with purpose.
                </p>
                <p>
                  We see your business as a layered ecosystem. We map its
                  capabilities, bottlenecks, and ambitions, then design
                  platforms and interactions that don’t just look good, but move
                  your operations forward—streamlining, scaling, and
                  differentiating.
                </p>
              </div>
            </div>

            {/* Right Column: The image, now a prominent visual element */}
            <div>
              <img
                src={whatwedo}
                alt="Digital Ecosystem"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>

          {/* Section 2: "What We Deliver" list, with a clear heading */}
          <div className="mt-24 sm:mt-32">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold tracking-tight text-gray-900">
                What We Deliver
              </h3>
            </div>
            {/* The list is now in a two-column grid for easy scanning */}
            <ul className="grid md:grid-cols-2 gap-x-12 gap-y-8 text-gray-700">
              <li className="space-y-1">
                <strong className="text-gray-900">
                  Bespoke Digital Ecosystems:
                </strong>
                <span>
                  From custom ERP platforms to intelligent workflow automations
                  that resonate with your business realities.
                </span>
              </li>
              <li className="space-y-1">
                <strong className="text-gray-900">Web & App Platforms:</strong>
                <span>
                  Secure, high-performance applications tailored for impeccable
                  usability and scale.
                </span>
              </li>
              <li className="space-y-1">
                <strong className="text-gray-900">
                  Performance & Infrastructure:
                </strong>
                <span>
                  Speed, security, and SEO—all sharpened to give your users what
                  they expect before they know they need it.
                </span>
              </li>
              <li className="space-y-1">
                <strong className="text-gray-900">Strategic Advisory:</strong>
                <span>
                  Clarity in direction, insight in choice. We partner with you
                  to chart the digital curve instead of trailing it.
                </span>
              </li>
            </ul>
          </div>

          {/* Section 3: A clean, centered Call to Action to end the page */}
          <div className="mt-24 sm:mt-32 text-center">
            <p className="text-xl font-semibold text-gray-800 max-w-3xl mx-auto">
              If you value rigour, craftsmanship, and long-term thinking, let’s
              build something that lasts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
