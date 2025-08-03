export default function Footer() {
  return (
    <footer className="w-full h-[70px] bg-[#EBEBEB] flex items-center justify-between px-4 lg:px-[84px]">
      {/* Left - Social Icons */}
      <div className="flex items-center gap-6">
        {/* Facebook Icon */}
        <div className="w-8 h-8 rounded-full bg-cupdf-gray flex items-center justify-center">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            <path
              d="M16 8C16 3.58172 12.4183 0 8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16C12.4183 16 16 12.4183 16 8Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* LinkedIn Icon */}
        <div className="w-8 h-8 rounded-full bg-cupdf-gray flex items-center justify-center">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            <circle cx="8" cy="8" r="8" fill="currentColor" />
            <circle cx="6.5" cy="6" r="0.8" fill="white" />
            <path
              d="M6.5 7.5V12"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M8.5 7.5V12"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M8.5 9.5C8.5 8.5 9.5 7.5 10.5 7.5C11.5 7.5 12.5 8.5 12.5 9.5V12"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Right - Footer Links */}
      <div className="flex items-center gap-4 lg:gap-8 text-sm">
        <span className="text-[#707070] font-mada text-sm font-normal">
          Careers
        </span>
        <div className="w-[2px] h-4 bg-cupdf-red"></div>
        <span className="text-[#707070] font-mada text-sm font-normal">
          Contact
        </span>
        <div className="w-[2px] h-4 bg-cupdf-red"></div>
        <span className="text-[#707070] font-mada text-sm font-normal">
          Terms and Conditions
        </span>
        <div className="w-[2px] h-4 bg-cupdf-red"></div>
        <span className="text-[#707070] font-mada text-sm font-normal">
          CEPT university
        </span>
      </div>
    </footer>
  );
}
