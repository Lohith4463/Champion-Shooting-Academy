
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold uppercase text-amber-400">Get In Touch</h2>
          <p className="text-lg text-gray-400 mt-2">Start your journey to become a champion today. We're here to help.</p>
        </div>
        <div className="flex flex-col lg:flex-row gap-10 bg-gray-800/50 p-8 rounded-lg border border-gray-700">
          <div className="lg:w-1/2 text-lg">
            <h3 className="text-4xl font-semibold text-white mb-6">Contact Details</h3>
            <ul className="space-y-6 text-gray-300">
              <li className="flex items-start">
                <svg className="w-7 h-7 mr-4 text-amber-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span>3rd floor, of styles spa, Tahsildar office, Sarpavaram Jct, opposite line, Ramanayapeta, Kakinada, Andhra Pradesh 533005</span>
              </li>
              <li className="flex items-center">
                 <svg className="w-6 h-6 mr-4 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <a href="tel:+919949896869" className="hover:text-amber-400">+91 99498 96869</a>
              </li>
              <li className="flex items-center">
                <svg className="w-6 h-6 mr-4 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <a href="mailto:info@championshooting.com" className="hover:text-amber-400">info@championshooting.com</a>
              </li>
            </ul>
             <h3 className="text-4xl font-semibold text-white mt-10 mb-6">Working Hours</h3>
             <div className="flex space-x-8">
                <div>
                    <p className="font-bold text-white">Weekdays</p>
                    <p className="text-gray-300">05:00 PM - 09:00 PM</p>
                </div>
                <div>
                    <p className="font-bold text-white">Weekends</p>
                    <p className="text-gray-300">10:00 AM - 06:00 PM</p>
                </div>
             </div>
          </div>
          <div className="lg:w-1/2">
            <iframe
              className="w-full h-full rounded-lg min-h-[400px]"
              // Use a simple coordinate-based embed URL to ensure the map renders inside an iframe
              src="https://www.google.com/maps?q=16.9960908,82.2436999&z=16&output=embed"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;