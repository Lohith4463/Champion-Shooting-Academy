import React, { useState, useEffect } from 'react';
import { LogoIcon, MenuIcon, XIcon } from './Icons';

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
    onClick: () => void;
    isActive: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children, onClick, isActive }) => {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        onClick(); // Close mobile menu if open
    };

    return (
        <li>
            <a 
                href={href} 
                onClick={handleNavClick}
                className={`block py-2 px-3 text-lg transition-colors duration-300 ${isActive ? 'text-amber-400' : 'text-gray-300 hover:text-amber-400'}`}
                aria-current={isActive ? 'page' : undefined}
            >
                {children}
            </a>
        </li>
    );
};

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const navLinks = [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#services', label: 'Training' },
        { href: '#gallery', label: 'Gallery' },
        { href: '#testimonials', label: 'Testimonials' },
        { href: '#contact', label: 'Contact' },
    ];
    
    useEffect(() => {
        const sections = navLinks.map(link => document.getElementById(link.href.substring(1))).filter(Boolean);

        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const windowHeight = window.innerHeight;

            let currentSectionId = activeSection;

            for (const section of sections) {
                if (section) {
                    const sectionTop = section.offsetTop - 100; // Offset for header height
                    const sectionHeight = section.offsetHeight;
                    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                        currentSectionId = section.id;
                        break;
                    }
                }
            }
            
            // Fallback for the last section when scrolled to the bottom
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
              currentSectionId = 'contact';
            }

            setActiveSection(currentSectionId);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check on load

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-sm transition-all duration-300">
            <nav className="container mx-auto px-6 py-3">
                <div className="flex justify-between items-center">
                    <a href="#home" onClick={handleLogoClick} className="flex items-center space-x-2">
                        <LogoIcon className="w-12 h-12" />
                        <span className="text-2xl lg:text-3xl font-bold uppercase tracking-wider text-white">Champion Academy</span>
                    </a>
                    <div className="hidden md:block">
                        <ul className="flex items-center space-x-6">
                            {navLinks.map((link) => (
                                <NavLink 
                                    key={link.href} 
                                    href={link.href}
                                    isActive={activeSection === link.href.substring(1)}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                        </ul>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none" aria-label="Toggle menu">
                            {isOpen ? <XIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
                        </button>
                    </div>
                </div>
            </nav>
            {isOpen && (
                <div className="md:hidden bg-gray-900/90 backdrop-blur-lg">
                    <ul className="flex flex-col items-center py-4">
                        {navLinks.map((link) => (
                            <NavLink 
                                key={link.href} 
                                href={link.href}
                                isActive={activeSection === link.href.substring(1)}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
};

export default Header;