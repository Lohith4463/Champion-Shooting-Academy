
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold uppercase text-amber-400">About the Academy</h2>
          <p className="text-lg text-gray-400 mt-2">Forging Champions with Precision and Passion</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1595052906299-d4163c46271a?q=80&w=1974&auto=format&fit=crop" 
              alt="Coach instructing a young shooter" 
              className="rounded-lg shadow-2xl w-full h-auto object-cover transform transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="md:w-1/2 text-lg text-gray-300 space-y-4">
            <h3 className="text-4xl font-semibold text-white mb-4">Our Vision</h3>
            <p>
              Champion Shooting Academy was founded with a single goal: to cultivate talent and create world-class shooters from Kakinada. We believe in a holistic approach, focusing not just on technique but also on mental fortitude, discipline, and sportsmanship.
            </p>
            <h3 className="text-4xl font-semibold text-white mt-6 mb-4">Our State-of-the-Art Facility</h3>
            <p>
              Our 10-meter range is equipped with modern electronic targets and international-standard equipment. We provide a safe, professional, and motivating environment for athletes to train, compete, and excel.
            </p>
             <h3 className="text-4xl font-semibold text-white mt-6 mb-4">Meet the Coach</h3>
            <p>
              Our academy is led by our esteemed coach, Sankar, a seasoned shooter with extensive experience competing at state and national levels. With a passion for mentoring, Coach Sankar has successfully trained over 10 athletes who have gone on to compete and get selected for state and south zone championships. His personalized coaching style focuses on unlocking each shooter's full potential.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;