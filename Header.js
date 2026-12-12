import { Bars3Icon } from '@heroicons/react/24/solid'
import { useState } from 'react'

export default function Header() {
  const [toggleMenu, setToggleMenu] = useState(false);
                    
  // Helper to close menu on click
  const handleLinkClick = () => {
    setToggleMenu(false);
  };

  return (
    <header className="flex justify-between items-center px-5 py-2 bg-primary fixed w-full top-0 z-50">
      <a className="font-bold text-black text-lg" href="#home">
        KIRUBANANTHAN.S
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden md:block">
        <ul className="flex space-x-6 text-white">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#resume">Resume</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Mobile Navigation */}
      {toggleMenu && (
        <nav className="block md:hidden absolute top-12 left-0 w-full bg-primary shadow-lg">
          <ul className="flex flex-col items-center text-white py-4 space-y-4 mobile-nav">
            <li><a href="#home" onClick={handleLinkClick}>Home</a></li>
            <li><a href="#about" onClick={handleLinkClick}>About</a></li>
            <li><a href="#projects" onClick={handleLinkClick}>Projects</a></li>
            <li><a href="#resume" onClick={handleLinkClick}>Resume</a></li>
            <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
          </ul>
        </nav>
      )}

      {/* Hamburger Button */}
      <button
        onClick={() => setToggleMenu(!toggleMenu)}
        className="block md:hidden"
      >
        <Bars3Icon className="text-white h-6" />
      </button>
    </header>
  );
}
