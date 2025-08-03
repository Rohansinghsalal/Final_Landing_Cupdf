import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function StickyHeader() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky header when scrolling past the hero section (around 800px)
      const scrollPosition = window.scrollY;
      setIsVisible(scrollPosition > 800);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 w-full bg-white shadow-md z-50 transition-all duration-300">
      <div className="w-full h-[75px] flex items-center justify-between px-[84px]">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2F25d66cc697b64b44a9a613f6a8465988?format=webp&width=800"
            alt="CUPDF CEPT University"
            className="h-[49px] w-auto object-contain"
          />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-[59px]">
          <Link
            to="/about"
            className="text-cupdf-black font-mada text-sm font-normal hover:text-cupdf-red transition-colors"
          >
            About Us
          </Link>
          
          <span className="text-cupdf-black font-mada text-sm font-normal hover:text-cupdf-red transition-colors cursor-pointer">
            Publications
          </span>
          
          <span className="text-cupdf-black font-mada text-sm font-normal hover:text-cupdf-red transition-colors cursor-pointer">
            Resources
          </span>
          
          <a
            href="https://coecept.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cupdf-black font-mada text-sm font-normal hover:text-cupdf-red transition-colors"
          >
            Ideas For Indian Cities
          </a>
          
          <span className="text-cupdf-black font-mada text-sm font-normal hover:text-cupdf-red transition-colors cursor-pointer">
            Training and Events
          </span>
        </nav>

        {/* Search Icon */}
        <button className="flex items-center justify-center w-8 h-8">
          <svg
            width="20"
            height="20"
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-cupdf-black"
          >
            <path
              d="M14.3125 12.9609H13.4125L13.0925 12.6519C14.3465 11.191 14.9857 9.30107 14.8759 7.37893C14.7661 5.4568 13.9159 3.65195 12.5038 2.34334C11.0916 1.03472 9.22737 0.324113 7.30245 0.360722C5.37754 0.397332 3.54167 1.17831 2.1803 2.53967C0.818931 3.90104 0.0379568 5.73691 0.00134744 7.66183C-0.0352619 9.58674 0.675341 11.451 1.98396 12.8631C3.29258 14.2753 5.09743 15.1255 7.01956 15.2353C8.94169 15.345 10.8316 14.7058 12.2925 13.4519L12.6015 13.7719V14.6719L18.3185 20.3819L20.0185 18.6819L14.3125 12.9609ZM7.45148 12.9609C6.4337 12.9609 5.43878 12.6591 4.59252 12.0936C3.74626 11.5282 3.08669 10.7245 2.6972 9.78415C2.30771 8.84384 2.2058 7.80915 2.40436 6.81092C2.60292 5.8127 3.09303 4.89577 3.81271 4.17609C4.53239 3.45641 5.44932 2.9663 6.44755 2.76774C7.44578 2.56918 8.48046 2.67109 9.42077 3.06058C10.3611 3.45006 11.1648 4.10964 11.7302 4.95589C12.2957 5.80215 12.5975 6.79708 12.5975 7.81486C12.5984 8.4909 12.4659 9.16048 12.2076 9.78524C11.9494 10.41 11.5703 10.9777 11.0923 11.4557C10.6143 11.9337 10.0466 12.3127 9.42186 12.571C8.7971 12.8293 8.12753 12.9618 7.45148 12.9609Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>

      {/* Vertical Separator Line */}
      <div className="w-full border-b border-[#DEDEDE]"></div>
    </div>
  );
}
