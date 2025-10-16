import React from 'react';
import GlassCard from '../components/GlassCard';
import Hero from '../components/Hero';

const BlogPage: React.FC = () => {
  return (
    <div>
        <Hero 
            imageUrl="https://picsum.photos/seed/blog/1920/1080"
            title="Insights & Perspectives"
            subtitle="Exploring the intersection of technology, strategy, and craftsmanship."
        />
        <div className="container mx-auto px-4 py-12 md:px-8 md:py-16">
            <GlassCard>
                <article className="space-y-6">
                    <header>
                        <h2 className="font-comfortaa text-2xl uppercase tracking-wide text-gray-800">The Philosophy of Enduring Digital Systems</h2>
                        <p className="text-xs text-gray-500 mt-2">Published on August 26, 2024 by Charles Duckitt</p>
                    </header>

                    <img src="https://picsum.photos/seed/blogpost/800/400" alt="Enduring Systems" className="rounded-lg shadow-md w-full" />

                    <div className="text-content text-gray-700 space-y-4">
                        <p>In a digital landscape obsessed with speed, disruption, and the next big thing, we rarely talk about endurance. We celebrate launches, not longevity. We praise innovation, but overlook maintenance. This short-term focus creates a cycle of digital decay: platforms are built, neglected, and eventually replaced at great cost, not just financially, but in lost knowledge and user trust.</p>

                        <blockquote className="border-l-4 border-blue-500 pl-4 py-2 italic my-4 bg-blue-50/50">
                            "The problem is rarely a lack of technical skill. It’s a matter of philosophy. Systems are too often treated as short-term tools, patched and layered without respect for the environment they inhabit."
                        </blockquote>

                        <p>An enduring digital system is different. It's not about using the trendiest framework or chasing fleeting design fads. It’s about building with intention, clarity, and a deep respect for the context in which the system operates. It's an ecosystem, not a monument. It’s designed to adapt, to be understood by future developers, and to grow stronger with use.</p>

                        <h3 className="font-comfortaa text-sm uppercase tracking-wider text-gray-800 pt-4" style={{ fontSize: '14px' }}>Three Pillars of Endurance</h3>
                        
                        <p><strong>1. Strategic Clarity:</strong> An enduring system begins not with code, but with questions. What problem does this truly solve? How will success be measured over five years, not just five months? This clarity informs an architecture that is fit for purpose—robust where it needs to be, flexible where it must be, and simple everywhere else.</p>

                        <p><strong>2. Maintainable Craftsmanship:</strong> Clean, well-documented code is the foundation. But it's also about choosing the right tools for the long haul, not just for the sprint. It means establishing rigorous processes for version control, testing, and deployment. Craftsmanship is the discipline of making choices that benefit the future maintainer as much as the current user.</p>

                        <p><strong>3. Deliberate Evolution:</strong> No system is static. An enduring platform is built for change. This means favouring modular, decoupled architectures (like headless CMSs) and robust APIs. It allows individual components to be updated or replaced without dismantling the entire structure. It's about planning for growth, not just for launch.</p>

                        <p>Building for endurance is a philosophical commitment. It is the refusal of mediocrity and the quiet, deliberate work of creating something that lasts. It's less glamorous than a disruptive launch, but its value compounds over time, creating a stable, reliable foundation upon which a business can truly build its future.</p>
                    </div>
                </article>
            </GlassCard>
        </div>
    </div>
  );
};

export default BlogPage;