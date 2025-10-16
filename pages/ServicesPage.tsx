import React from 'react';
import GlassCard from '../components/GlassCard';
import Hero from '../components/Hero';

const ServiceSection: React.FC<{ title: string; children: React.ReactNode; imageUrl: string }> = ({ title, children, imageUrl }) => (
    <div className="mb-8 last:mb-0">
        <h3 className="font-comfortaa text-xs uppercase tracking-wider text-gray-800 mb-4 pb-2 border-b border-gray-200" style={{ fontSize: '14px' }}>{title}</h3>
        <div className="grid md:grid-cols-5 gap-6">
            <div className="md:col-span-3 space-y-3">{children}</div>
            <div className="md:col-span-2 flex items-center">
                <img src={imageUrl} alt={title} className="rounded-lg shadow-md w-full h-auto object-cover max-h-48" />
            </div>
        </div>
    </div>
);

const ProjectCard: React.FC<{name: string, description: string, tech: string}> = ({name, description, tech}) => (
    <div className="border border-gray-200 rounded-lg p-4 bg-white/50">
        <h4 className="font-comfortaa text-xs uppercase text-blue-600" style={{ fontSize: '14px' }}>{name}</h4>
        <p className="mt-2 text-content">{description}</p>
        <p className="mt-3 text-content"><strong className="font-semibold">Highlights & Technologies:</strong> {tech}</p>
    </div>
);

const ServicesPage: React.FC = () => {
    return (
        <div>
            <Hero
                imageUrl="https://picsum.photos/seed/services/1920/1080"
                title="Engineering with Intention"
                subtitle="We deliver systems with cause. Every project is an opportunity to eliminate friction, improve capacity, and sharpen decisions."
            />
            <div className="container mx-auto px-4 py-12 md:px-8 md:py-16">
                <div className="space-y-12">
                    <GlassCard title="Our Services">
                        <ServiceSection title="Platform & CMS Development" imageUrl="https://picsum.photos/seed/cms/400/300">
                            <p>We build large-scale, mission-critical, and tightly integrated digital platforms. Our experience includes developing secure national-level systems that unify payments, manage distributed user access across hundreds of locations, and operate reliably under immense load.</p>
                        </ServiceSection>
                        <ServiceSection title="Modern Web & Application Development" imageUrl="https://picsum.photos/seed/modernweb/400/300">
                            <p>For projects demanding exceptional speed, fluid interactivity, and complex state management, we specialise in building high-performance web and mobile applications using leading-edge JavaScript frameworks and architectures like React, Next.js, and Vite.</p>
                        </ServiceSection>
                        <ServiceSection title="Performance, Infrastructure & Security" imageUrl="https://picsum.photos/seed/security/400/300">
                            <p>An optimized site isn’t a nice-to-have; it’s the difference between being found and being ignored. We audit, analyse, and engineer every layer of your digital infrastructure for peak performance and resilience, achieving A+ scores on Core Web Vitals.</p>
                        </ServiceSection>
                        <ServiceSection title="ERP, Automations & Workflow" imageUrl="https://picsum.photos/seed/erp/400/300">
                            <p>Brilliant teams are often hampered by fragmented systems. We design internal platforms and automation pipelines that reduce manual error, surface critical insights, and free your people to focus on what matters.</p>
                        </ServiceSection>
                        <ServiceSection title="AI Agent & Automation Development" imageUrl="https://picsum.photos/seed/ai/400/300">
                            <p>Beyond conventional software, we engineer bespoke AI agents designed to function as intelligent extensions of your team, solving concrete business problems—from intelligent customer support to automated workflow agents.</p>
                        </ServiceSection>
                    </GlassCard>

                    <GlassCard title="Project Showcase">
                        <p>Theory is one thing; execution is another. Below are recent projects that demonstrate our capabilities in modern web application development.</p>
                        <div className="mt-6 space-y-6">
                            <ProjectCard 
                                name="1. CapeGo.app"
                                description="A hyper-local service and discovery platform designed to connect users with businesses and events in their immediate vicinity. The application required a highly responsive interface, real-time data fetching, and an architecture optimized for search engine visibility."
                                tech="Built with Next.js and React for exceptional performance, integrated with mapping and location-based APIs, and structured with a headless architecture."
                            />
                            <ProjectCard 
                                name="2. MyLucidLife.app"
                                description="A personal wellness and journaling application focused on providing a serene, intuitive, and private space for users. The primary challenge was creating a polished, seamless user experience that felt both modern and calming."
                                tech="Developed as a Single-Page Application (SPA) using React, powered by a secure Node.js backend, with a meticulous focus on an intuitive and engaging UI/UX."
                            />
                            <ProjectCard 
                                name="3. Thync.Digital"
                                description="A digital portfolio and content hub designed to showcase projects and articles with a primary focus on speed and content delivery, reflecting a commitment to technical excellence."
                                tech="Built using Vite, a next-generation frontend tooling framework, for an incredibly fast and highly optimized final build. The static-first architecture ensures peak performance, security, and low hosting costs."
                            />
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;