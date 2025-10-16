import React from 'react';
import GlassCard from '../components/GlassCard';
import ContactForm from '../components/ContactForm';
import Hero from '../components/Hero';

const ContactPage: React.FC = () => {
  return (
    <div>
        <Hero 
            imageUrl="https://picsum.photos/seed/contact/1920/1080"
            title="Let's Build Something That Lasts"
            subtitle="If you value integrity, partnership, and long-term reliability, I welcome the conversation."
        />
        <div className="container mx-auto px-4 py-12 md:px-8 md:py-16">
            <div className="max-w-2xl mx-auto space-y-12">
                <GlassCard>
                    <p>Integrity, for me, means resisting shortcuts, cutting corners, or chasing quick wins at the expense of long-term reliability. Partnership means providing honest guidance, clear trade-offs, and solutions that clients can understand, manage, and grow with confidence.</p>
                    <p>If that resonates with you, I welcome the conversation. If not, I understand—not everyone refuses mediocrity.</p>
                </GlassCard>

                <GlassCard title="Get In Touch">
                    <ContactForm />
                </GlassCard>
            </div>
        </div>
    </div>
  );
};

export default ContactPage;