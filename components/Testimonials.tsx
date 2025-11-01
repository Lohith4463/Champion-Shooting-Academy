
import React from 'react';
import { QuoteIcon } from './Icons';

interface TestimonialCardProps {
  quote: string;
  name: string;
  achievement: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, achievement }) => (
  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-8 flex flex-col transition-all duration-300 hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/10">
    <QuoteIcon className="w-10 h-10 text-amber-400 mb-4" />
    <p className="text-gray-300 mb-6 flex-grow italic">"{quote}"</p>
    <div className="mt-auto">
        <p className="font-bold text-lg text-white">{name}</p>
        <p className="text-amber-400">{achievement}</p>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold uppercase text-amber-400">What Our Shooters Say</h2>
          <p className="text-lg text-gray-400 mt-2">Stories of dedication, growth, and success.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TestimonialCard
            quote="The coaching here is top-notch. I went from a beginner to winning a state-level medal in just one year. The focus on mental training was a game-changer for me."
            name="Ananya Sharma"
            achievement="State Level Gold Medalist"
          />
          <TestimonialCard
            quote="A fantastic facility with world-class equipment. The coaches provide personalized attention that helps you improve consistently. Highly recommended for serious shooters."
            name="Rohan Varma"
            achievement="National Participant"
          />
          <TestimonialCard
            quote="My son's focus and discipline have improved immensely since joining the academy. It's more than just shooting; it's about character building. We are very grateful."
            name="Prakash Rao"
            achievement="Parent"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;