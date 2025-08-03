import { useState } from "react";
import AboutUsHeader from "../components/AboutUsHeader";
import Footer from "../components/Footer";

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState("about-cupdf");

  return (
    <div className="min-h-screen bg-white font-mada">
      <AboutUsHeader />
      
      {/* About Us Section Header */}
      <div className="px-[84px] pt-6">
        <h2 className="text-cupdf-red font-mada text-base font-bold tracking-wide mb-4">
          ABOUT US
        </h2>

        {/* Tabs */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab("about-cupdf")}
            className={`relative px-2.5 py-1 transition-colors ${
              activeTab === "about-cupdf"
                ? "text-white bg-cupdf-red"
                : "text-cupdf-black bg-white border-b-2 border-cupdf-black"
            }`}
          >
            <span className="font-mada text-sm font-normal">About CUPDF</span>
          </button>
          
          <button
            onClick={() => setActiveTab("people")}
            className={`relative px-2.5 py-1 transition-colors ${
              activeTab === "people"
                ? "text-white bg-cupdf-red"
                : "text-cupdf-black bg-white border-b-2 border-cupdf-black"
            }`}
          >
            <span className="font-mada text-sm font-normal">People</span>
          </button>
        </div>

        {/* Content based on active tab */}
        {activeTab === "about-cupdf" && (
          <div>
            {/* Title */}
            <h1 className="text-cupdf-black font-mada text-[40px] leading-[45px] font-normal mb-10 max-w-[546px]">
              A Centre of Excellence for Research and Capacity Building
            </h1>

            {/* Main Building Image */}
            <div className="w-full max-w-[1113px] h-[605px] mb-12">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fefbb5c4c87694d1eb2268c85709cebdd?format=webp&width=800"
                alt="CEPT University Building"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description Text */}
            <div className="max-w-[735px] space-y-6 text-cupdf-gray font-mada text-base leading-relaxed">
              <p>
                In December 2023, CEPT University was declared a Centre of Excellence in Urban Planning and Design with a substantial ₹7250 Cr endowment for 25 years. This unprecedented investment marks a new era in urban planning education and research in India.
              </p>
              
              <p>
                CUPDF offers bespoke training programs for in-service professionals through curated modules, peer learning, expert mentorship, field visits, and hands-on learning experiences. Events include masterclasses, workshops, conferences, and credit-based certificate courses that build capacity across government, academia, and practice.
              </p>
              
              <p>
                These initiatives support urban transformation aligned with the nation's priorities for urban planning and design. Our multidisciplinary approach combines cutting-edge research with practical applications, creating knowledge that directly impacts policy and practice.
              </p>
              
              <p>
                The Centre focuses on developing innovative solutions for India's complex urban challenges, from sustainable development and climate resilience to heritage conservation and smart city initiatives. Through collaborative partnerships with government, academia, and industry, we aim to transform how cities are planned, designed, and managed across the country.
              </p>
            </div>
          </div>
        )}

        {activeTab === "people" && (
          <div>
            <h1 className="text-cupdf-black font-mada text-[40px] leading-[45px] font-normal mb-10">
              Our Team
            </h1>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1113px]">
              {/* Team member cards would go here */}
              <div className="text-center">
                <div className="w-40 h-40 bg-cupdf-gray/20 rounded-full mx-auto mb-4"></div>
                <h3 className="text-cupdf-black font-mada text-lg font-bold mb-2">Dr. Team Member</h3>
                <p className="text-cupdf-gray font-mada text-sm">Director</p>
              </div>
              
              <div className="text-center">
                <div className="w-40 h-40 bg-cupdf-gray/20 rounded-full mx-auto mb-4"></div>
                <h3 className="text-cupdf-black font-mada text-lg font-bold mb-2">Dr. Team Member</h3>
                <p className="text-cupdf-gray font-mada text-sm">Senior Research Fellow</p>
              </div>
              
              <div className="text-center">
                <div className="w-40 h-40 bg-cupdf-gray/20 rounded-full mx-auto mb-4"></div>
                <h3 className="text-cupdf-black font-mada text-lg font-bold mb-2">Dr. Team Member</h3>
                <p className="text-cupdf-gray font-mada text-sm">Research Associate</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Spacer for footer */}
      <div className="pb-20"></div>
      
      <Footer />
    </div>
  );
}
