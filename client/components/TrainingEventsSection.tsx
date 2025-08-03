import { useState } from "react";

export default function TrainingEventsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // All 9 training images
  const trainingImages = [
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fbdbc8583892c49d196799ce4e60c736b?format=webp&width=800",
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2F7d407c6f3278456188b68f38597e0c43?format=webp&width=800",
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fcbb390c1aa43492d9cb952f583ec9477?format=webp&width=800",
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fb43e78a262f2482b8b4c7d970a6b2048?format=webp&width=800",
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fa4fe3fb726bc4efe9836b1da392902f3?format=webp&width=800",
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2F9bfd2962c2c34140aba85235ed63a30b?format=webp&width=800",
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fef7fdc4c415c457a9e1c2e20a5c3a620?format=webp&width=800",
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fe64b944e15704ac49347b99b21e01ead?format=webp&width=800",
    "https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fe28e111aca2a41c2bb8c805e96a5dc0e?format=webp&width=800"
  ];

  // Group images into pairs (2 images per slide)
  const imageSlides = [];
  for (let i = 0; i < trainingImages.length; i += 2) {
    imageSlides.push(trainingImages.slice(i, i + 2));
  }

  const totalSlides = imageSlides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
  };

  return (
    <section className="w-full bg-white">
      <div className="w-full max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="px-4 lg:px-[84px] pt-1">
          <div className="flex flex-col gap-3 mb-12">
            <div className="w-full h-[2px] bg-cupdf-red"></div>
            <h2 className="text-cupdf-red font-mada text-base font-bold tracking-wide">
              TRAINING AND EVENTS
            </h2>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Left Content */}
          <div className="px-4 lg:px-[84px] lg:w-[460px] flex-shrink-0">
            <div className="flex flex-col gap-8">
              <p className="text-cupdf-gray font-mada text-base font-normal max-w-[306px]">
                CUPDF offers bespoke training programs for in-service professionals through curated modules, peer learning, expert mentorship, field visits, and hands-on learning experiences. Events include masterclasses, workshops, conferences, and credit-based certificate courses that build capacity across government, academia, and practice. These initiatives support urban transformation aligned with the nation's priorities for urban planning and design.
              </p>
              <div className="flex flex-col justify-center items-start gap-0.5 w-[115px]">
                <span className="text-cupdf-black font-mada text-xs font-normal">
                  Read More
                </span>
                <div className="w-[115px] h-[3px] bg-cupdf-black"></div>
              </div>
            </div>
          </div>

          {/* Right Images Slider */}
          <div className="flex-1 px-4 lg:px-0">
            <div className="relative w-full h-[274px] overflow-hidden">
              {/* Images Container */}
              <div 
                className="flex transition-transform duration-500 ease-in-out h-full"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {imageSlides.map((slide, slideIndex) => (
                  <div key={slideIndex} className="w-full h-full flex-shrink-0 flex gap-2">
                    {slide.map((image, imageIndex) => (
                      <div 
                        key={imageIndex} 
                        className={`h-full object-cover ${slide.length === 2 ? 'w-1/2' : 'w-full'}`}
                      >
                        <img
                          src={image}
                          alt={`Training Event ${slideIndex * 2 + imageIndex + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                aria-label="Previous images"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                aria-label="Next images"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex gap-1.5 mt-6 px-4 lg:px-0 justify-center">
              {imageSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-[30px] h-1 transition-colors ${
                    currentSlide === index ? 'bg-cupdf-red' : 'bg-cupdf-bottom-gray'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Slide Counter */}
            <div className="text-center mt-4">
              <span className="text-cupdf-gray font-mada text-sm">
                {currentSlide + 1} / {totalSlides}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
