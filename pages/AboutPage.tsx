import React from "react";
import GlassCard from "../components/GlassCard";
import Hero from "../components/Hero";
import AboutHero from "../assets/about-hero.webp";
import Charles from "../assets/charles.webp";
import Process from "../assets/process.webp";

const ProcessStep: React.FC<{
  number: number;
  title: string;
  children: React.ReactNode;
}> = ({ number, title, children }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-100 neumorphic-shadow flex items-center justify-center font-comfortaa text-sm text-gray-700">
      {number}
    </div>
    <div>
      <h3
        className="font-comfortaa text-xs uppercase tracking-wider text-gray-800 mb-1"
        style={{ fontSize: "14px" }}
      >
        {title}
      </h3>
      <p className="text-content text-gray-600">{children}</p>
    </div>
  </div>
);

const AboutPage: React.FC = () => {
  return (
    <div>
      <Hero
        imageUrl={AboutHero}
        title="The Thync Philosophy"
        subtitle="Integrity is the only foundation that lasts."
      />
      <div className="container mx-auto px-4 py-12 md:px-8 md:py-16">
        <div className="space-y-12">
          <GlassCard title="Our Philosophy">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <p>
                  I’ve spent decades working with technology and organisations,
                  learning to see patterns in how digital systems succeed—or
                  fail. Too often, I’ve seen companies invest heavily in
                  platforms without the follow-through required to maintain
                  them. The result is always the same: code breaks,
                  documentation is lost, and good intentions collapse.
                </p>
                <p>
                  One has to understand the work — see it, feel it, tracing how
                  it behaves over time. That’s the essence of “Thync”: looking
                  beneath the surface until the root of a problem is clear, then
                  designing a solution that stays sound as the organisation
                  changes. Not a quick patch, but a foundation that endures.
                </p>
              </div>
              <img
                src={Charles}
                alt="Philosophy"
                className="rounded-lg shadow-md w-[300px] h-auto"
              />
            </div>
            <div className="mt-6 space-y-4">
              <p>
                My work is the opposite of that cycle. With broad technical
                knowledge across full-stack development, server management, and
                security architecture, I build the structures, schedules, and
                documentation so that what we create together doesn’t just
                survive, but grows stronger with use.
              </p>
              <p>
                The problem is rarely a lack of technical skill. It’s a matter
                of philosophy. This is why most of my projects are intimate,
                hands-on, and highly personal. When a challenge requires extra
                expertise, I bring in trusted collaborators—colleagues whose
                standards match mine. The outcome is always the same: Clear,
                usable, and built to endure.
              </p>
            </div>
          </GlassCard>

          <GlassCard title="Our Deliberate Process">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <img
                src={Process}
                alt="Process"
                className="rounded-lg shadow-md w-{300px] h-auto order-last md:order-first"
              />
              <div className="space-y-6">
                <ProcessStep number={1} title="Discovery & Strategic Alignment">
                  We immerse ourselves in your business, goals, and constraints
                  to define what success looks like with clear metrics and
                  milestones.
                </ProcessStep>
                <ProcessStep number={2} title="Design & Technical Architecture">
                  We plan the solution with system layouts, data flows, and
                  wireframes. You see exactly what will be built and why.
                </ProcessStep>
                <ProcessStep number={3} title="Build & Integration">
                  Code, integrations, and APIs are developed with testable
                  steps, version control, and security checks from day one.
                </ProcessStep>
                <ProcessStep
                  number={4}
                  title="Refinement, Testing & Optimization"
                >
                  We audit, analyse, and engineer. We test for real-world
                  scenarios, fine-tune performance, and harden security.
                </ProcessStep>
                <ProcessStep number={5} title="Launch & Post-Launch Support">
                  We manage deployment carefully and offer support, maintenance,
                  and performance monitoring to ensure solutions remain
                  effective.
                </ProcessStep>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
