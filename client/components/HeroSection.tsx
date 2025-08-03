export default function HeroSection() {
  return (
    <section className="w-full h-[726px] bg-white flex flex-col justify-center items-center px-4 lg:px-[267px] py-[159px]">
      <div className="flex flex-col items-center gap-10 lg:gap-[160px] w-full max-w-[745px]">
        {/* Logos Container */}
        <div className="w-full flex justify-center">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2F25d66cc697b64b44a9a613f6a8465988?format=webp&width=800"
            alt="CUPDF and CEPT University Logos"
            className="w-full h-auto max-w-[745px] max-h-[119px] object-contain"
          />
        </div>

        {/* Scroll Down Arrow */}
        <div className="flex justify-center">
          <svg
            width="23"
            height="15"
            viewBox="0 0 23 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-cupdf-gray"
          >
            <path
              d="M8.20233 10.445L11.5 13.743L14.7977 10.445L17.5 13.167L11.5 19.167L5.5 13.167L8.20233 10.445Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
