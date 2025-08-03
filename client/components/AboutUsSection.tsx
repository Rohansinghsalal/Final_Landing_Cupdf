import { Link } from "react-router-dom";

export default function AboutUsSection() {
  return (
    <section className="w-full bg-white px-4 lg:px-[84px] py-12 lg:py-0">
      <div className="w-full max-w-[1112px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-3 mb-12">
          <div className="w-full h-[2px] bg-cupdf-red"></div>
          <h2 className="text-cupdf-red font-mada text-base font-bold tracking-wide">
            ABOUT US
          </h2>
        </div>

        {/* Content Container */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="flex flex-col gap-12 lg:w-[293px] flex-shrink-0">
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-6">
                <h3 className="text-cupdf-black font-mada text-2xl lg:text-[40px] lg:leading-[45px] font-normal">
                  A Centre of Excellence for Research and Capacity Building
                </h3>
                <p className="text-cupdf-gray font-mada text-base font-normal leading-normal max-w-[268px]">
                  In December 2023, CEPT University was declared a Centre of Excellence in Urban Planning and Design with a 7250 Cr endowment for 25 years. This will drive research and training to enhance urban
                </p>
              </div>
            </div>

            {/* Read More Button */}
            <Link to="/about" className="flex flex-col justify-center items-start gap-0.5 w-[115px] hover:opacity-75 transition-opacity">
              <span className="text-cupdf-black font-mada text-xs font-normal">
                Read More
              </span>
              <div className="w-[115px] h-[3px] bg-cupdf-black"></div>
            </Link>
          </div>

          {/* Right Image */}
          <div className="lg:w-[736px] lg:h-[400px] flex-shrink-0">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fefbb5c4c87694d1eb2268c85709cebdd?format=webp&width=800"
              alt="CEPT University Building"
              className="w-full h-full object-cover rounded-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
