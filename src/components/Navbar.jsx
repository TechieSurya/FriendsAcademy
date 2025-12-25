import React, { useState } from 'react';
import logo from '../assets/logo.jpg';
import branch from '../assets/branch.png';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="w-full bg-white fixed top-0 left-0 right-0 pt-2 pb-0 z-50 shadow-md">

            {/* Branch Icon - Top Right (Desktop Only) */}
            <img
                src={branch}
                alt="Branch"
                className="absolute top-2 right-4 h-24 w-24 object-contain opacity-90 -rotate-12 z-50 hidden md:block"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex justify-between items-center md:items-end pb-1">

                    <div className="flex-shrink-0 flex items-center">
                        <img
                            className="h-16 md:h-20 w-auto object-contain transition-all duration-300"
                            src={logo}
                            alt="Friends Academy Botany Coaching"
                        />
                    </div>

                    {/* Right Side */}
                    <div className="flex flex-col items-end justify-end md:w-full">
                        <div className="flex items-center space-x-4 md:space-x-12">

                            {/* Desktop Navigation */}
                            <a
                                href="#home"
                                className="font-bold text-[#bfa15f] border-b-4 border-[#bfa15f] pb-1.5 text-lg"
                            >
                                Home
                            </a>
                            <a
                                href="#about"
                                className="font-bold text-gray-900 hover:text-[#bfa15f] pb-1.5 text-lg transition-colors"
                            >
                                About Us
                            </a>
                            <a
                                href="#courses"
                                className="font-bold text-gray-900 hover:text-[#bfa15f] pb-1.5 text-lg transition-colors"
                            >
                                Courses
                            </a>
                            <a
                                href="#contact"
                                className="font-bold text-gray-900 hover:text-[#bfa15f] pb-1.5 text-lg transition-colors"
                            >
                                Contact
                            </a>



                            {/* Mobile Menu Button */}
                            <div className="md:hidden flex items-center">
                                <button
                                    onClick={() => setIsOpen(!isOpen)}
                                    className="text-gray-900 hover:text-[#bfa15f] focus:outline-none"
                                >
                                    {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 z-50">
                    <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col items-center">
                        <a
                            href="#home"
                            className="block w-full text-center font-bold text-[#bfa15f] py-3 text-xl bg-gray-50 rounded"
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </a>
                        <a
                            href="#about"
                            className="block w-full text-center font-bold text-gray-900 hover:text-[#bfa15f] py-3 text-xl hover:bg-gray-50 rounded"
                            onClick={() => setIsOpen(false)}
                        >
                            About Us
                        </a>
                        <a
                            href="#courses"
                            className="block w-full text-center font-bold text-gray-900 hover:text-[#bfa15f] py-3 text-xl hover:bg-gray-50 rounded"
                            onClick={() => setIsOpen(false)}
                        >
                            Courses
                        </a>
                        <a
                            href="#contact"
                            className="block w-full text-center font-bold text-gray-900 hover:text-[#bfa15f] py-3 text-xl hover:bg-gray-50 rounded"
                            onClick={() => setIsOpen(false)}
                        >
                            Contact
                        </a>
                    </div>
                </div>
            )}

            {/* Bottom Green Bar */}
            <div className="h-2 bg-[#1e4d2b] w-full"></div>
        </nav>
    );
};

export default Navbar;
