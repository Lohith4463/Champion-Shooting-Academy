
import React from 'react';
import { StarIcon } from './Icons';

const Poster: React.FC = () => {
  return (
    <section id="poster" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="relative rounded-lg shadow-2xl overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1599409333834-4a2e57a3e664?q=80&w=2070&auto=format&fit=crop"
            alt="Shooter aiming a rifle"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
          <div className="relative p-8 md:p-12 lg:p-16">
            <div className="flex flex-col lg:flex-row items-center gap-10">
                <div className="lg:w-2/3 text-white">
                    <h2 className="text-5xl md:text-6xl font-bold uppercase text-amber-400">Join the Champions</h2>
                    <p className="mt-4 text-lg text-gray-300 max-w-2xl">
                        Take the first step towards the podium. At Champion Shooting Academy, we don't just teach shooting; we build champions from the ground up.
                    </p>
                    <ul className="mt-8 space-y-4 text-xl">
                        <li className="flex items-center">
                            <StarIcon className="w-6 h-6 mr-3 text-amber-400" />
                            <span>Expert Coaching by Coach Sankar</span>
                        </li>
                        <li className="flex items-center">
                            <StarIcon className="w-6 h-6 mr-3 text-amber-400" />
                            <span>State-of-the-Art 10m Range</span>
                        </li>
                        <li className="flex items-center">
                            <StarIcon className="w-6 h-6 mr-3 text-amber-400" />
                            <span>Proven Track Record of Success</span>
                        </li>
                    </ul>
                </div>
                 <div className="lg:w-1/3 w-full bg-gray-800/60 p-8 rounded-lg border border-amber-500">
                    <h3 className="text-4xl font-bold text-white text-center mb-6">Enroll Now!</h3>
                    <div className="space-y-4 text-center">
                         <div>
                            <p className="font-bold text-amber-400">Location</p>
                            <p className="text-gray-300">Sarpavaram Jct, Kakinada</p>
                        </div>
                         <div>
                            <p className="font-bold text-amber-400">Call Us</p>
                            <p className="text-gray-300 text-lg">+91 12345 67890</p>
                        </div>
                        <a
                            href="#contact"
                            className="mt-6 inline-block bg-amber-500 text-gray-900 font-bold py-3 px-8 rounded-full text-lg uppercase tracking-wider transition-transform duration-300 hover:bg-amber-400 hover:scale-105 w-full"
                        >
                            Get Directions
                        </a>
                    </div>
                 </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Poster;
