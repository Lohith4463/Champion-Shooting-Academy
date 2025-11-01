
import React from 'react';
import { PistolIcon, RifleIcon } from './Icons';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, features }) => (
  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-8 flex flex-col items-center text-center transition-all duration-300 hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-2">
    <div className="mb-6 text-amber-400">{icon}</div>
    <h3 className="text-4xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-gray-400 mb-6 flex-grow">{description}</p>
    <ul className="space-y-2 text-left text-gray-300">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start">
          <svg className="w-5 h-5 mr-2 text-amber-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  </div>
);


const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold uppercase text-amber-400">Training Programs</h2>
          <p className="text-lg text-gray-400 mt-2">Master the art of shooting with our expert guidance.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          <ServiceCard
            icon={<PistolIcon className="w-16 h-16" />}
            title="10m Air Pistol"
            description="Develop pinpoint accuracy and unwavering focus in our specialized Air Pistol program, designed for all skill levels from beginner to advanced."
            features={[
                "Personalized Coaching Sessions",
                "Advanced Technique Analysis",
                "Mental Strength Conditioning",
                "Competition Preparation"
            ]}
          />
          <ServiceCard
            icon={<RifleIcon className="w-16 h-16" />}
            title="10m Air Rifle"
            description="Build a strong foundation and achieve perfect stability with our comprehensive Air Rifle training, focusing on posture, breathing, and trigger control."
            features={[
                "State-of-the-Art Equipment",
                "Physical Fitness for Shooters",
                "SCATT Training System",
                "Regular Performance Reviews"
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
