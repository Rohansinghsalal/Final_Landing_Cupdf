import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  return (
    <header className="w-full h-[70px] bg-white relative z-20">
      <div className="flex items-center justify-between px-7 h-full">
        {/* Hamburger Menu */}
        <button 
          onClick={toggleMobileMenu}
          className="flex flex-col justify-center items-center w-7 h-7"
        >
          <div className="w-7 h-[3px] bg-cupdf-black mb-[3.5px]"></div>
          <div className="w-7 h-[3px] bg-cupdf-black mb-[3.5px]"></div>
          <div className="w-7 h-[3px] bg-cupdf-black"></div>
        </button>

        {/* Search Icon */}
        <button className="flex items-center justify-center w-8 h-8">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-cupdf-black"
          >
            <circle
              cx="11"
              cy="11"
              r="8"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown - All navigation hidden here */}
      {showMobileMenu && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-gray-200 shadow-lg">
          <nav className="flex flex-col py-4">
            <Link
              to="/about"
              className="px-7 py-3 text-cupdf-gray hover:text-cupdf-red font-mada text-sm font-normal transition-colors"
              onClick={() => setShowMobileMenu(false)}
            >
              About Us
            </Link>
            
            <span className="px-7 py-3 text-cupdf-gray hover:text-cupdf-red font-mada text-sm font-normal transition-colors cursor-pointer">
              Publications
            </span>
            
            <div className="px-7">
              <div className="py-3 text-cupdf-gray font-mada text-sm font-normal">
                Resources
              </div>
              <div className="pl-4 space-y-2">
                <div className="py-2 text-cupdf-gray hover:text-cupdf-red font-mada text-sm transition-colors cursor-pointer">
                  Figure Ground
                </div>
                <div className="py-2 text-cupdf-gray hover:text-cupdf-red font-mada text-sm transition-colors cursor-pointer">
                  Urban Morphology
                </div>
              </div>
            </div>
            
            <a
              href="https://coecept.substack.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 text-cupdf-gray hover:text-cupdf-red font-mada text-sm font-normal transition-colors"
              onClick={() => setShowMobileMenu(false)}
            >
              Ideas for Indian Cities
            </a>
            
            <span className="px-7 py-3 text-cupdf-gray hover:text-cupdf-red font-mada text-sm font-normal transition-colors cursor-pointer">
              Training & Events
            </span>
          </nav>
        </div>
      )}
    </header>
  );
}
