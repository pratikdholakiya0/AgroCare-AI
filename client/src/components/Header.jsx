import React, { useState } from 'react';
import { useNavigate } from 'react-router';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <a href="#" className="text-2xl font-bold text-primary-green">
          AgroCare AI
        </a>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-text-dark hover:text-primary-green transition duration-300">Features</a>
          <a href="#" className="text-text-dark hover:text-primary-green transition duration-300">Testimonials</a>
          <a href="#" className="text-text-dark hover:text-primary-green transition duration-300">Pricing</a>
        </div>
        
        <div className="hidden md:flex items-center space-x-4">
            <a href="/login" className="text-text-dark font-semibold hover:text-primary-green transition duration-300 px-4 py-2">
                Login
            </a>
            <a href="#" className="bg-primary-green text-white font-semibold py-2 px-6 rounded-base hover:bg-dark-green transition duration-300 transform hover:-translate-y-0.5">
                Get Started
            </a>
        </div>

        <div className="md:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-text-dark focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
                <svg className={`absolute top-0 left-0 w-6 h-6 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
                <svg className={`absolute top-0 left-0 w-6 h-6 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </div>
          </button>
        </div>
      </nav>

      <div
        className={`
          md:hidden absolute top-full left-0 w-full bg-white shadow-lg
          transition-all duration-300 ease-in-out transform
          ${isMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'}
        `}
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
            <a href="#" className="block py-2 text-text-dark hover:text-primary-green">Features</a>
            <a href="#" className="block py-2 text-text-dark hover:text-primary-green">Testimonials</a>
            <a href="#" className="block py-2 text-text-dark hover:text-primary-green">Pricing</a>
            <div className="border-t my-2"></div>
            <a href="#" className="block py-2 font-semibold text-primary-green" onClick={()=> navigate("/login")}>Login</a>
            <a href="#" className="block w-full text-center bg-primary-green text-white font-semibold py-2 px-4 rounded-base hover:bg-dark-green transition duration-300">
                Get Started
            </a>
        </div>
      </div>
    </header>
  );
};

export default Header;