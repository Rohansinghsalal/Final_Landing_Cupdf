export default function NewsletterSection() {
  return (
    <section className="w-full bg-white px-4 lg:px-[84px] py-8">
      <div className="w-full max-w-[1112px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="w-full h-[2px] bg-cupdf-red"></div>
          <h2 className="text-cupdf-red font-mada text-base font-bold tracking-wide">
            NEWSLETTER
          </h2>
        </div>

        {/* Content Container */}
        <div className="flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-[60px]">
          {/* Left Content - Ideas for Indian Cities */}
          <div className="flex flex-col gap-8 lg:w-[302px] flex-shrink-0">
            <div className="flex flex-col gap-4">
              <h3 className="text-cupdf-black font-mada text-2xl lg:text-[40px] lg:leading-[45px] font-normal max-w-[229px]">
                Ideas for Indian Cities
              </h3>
              <p className="text-cupdf-gray font-mada text-base font-normal max-w-[308px]">
                Conducting research to identify urban challenges and opportunities. Using data and technology, we generate insights that inform better planning and governance.
              </p>
            </div>
            <a 
              href="https://coecept.substack.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col justify-center items-start gap-0.5 w-[115px] hover:opacity-75 transition-opacity"
            >
              <span className="text-cupdf-black font-mada text-xs font-normal">
                Read More
              </span>
              <div className="w-[115px] h-[3px] bg-cupdf-black"></div>
            </a>
          </div>

          {/* Right Content - Articles */}
          <div className="flex flex-col gap-6 flex-1">
            <div className="w-full h-[2px] bg-cupdf-bottom-gray"></div>

            {/* Article 1 - #3 Urban Planning System */}
            <a 
              href="https://coecept.substack.com/p/3-urban-planning-system-floorspace"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-16 hover:opacity-90 transition-opacity"
            >
              <div className="flex flex-col gap-8 flex-1">
                <div className="flex flex-col gap-2">
                  <h4 className="text-cupdf-black font-mada text-xl lg:text-2xl font-bold max-w-[416px]">
                    #3: Urban Planning System | Floorspace and Ground Cover | Triumph of the City
                  </h4>
                  <p className="text-cupdf-gray font-mada text-base font-normal max-w-[436px]">
                    An essay on reimagining the urban planning system, an insight on the relationship between urban form, floorspace…
                  </p>
                </div>
                <span className="text-cupdf-gray font-mada text-sm font-normal">
                  MAR 21 • IDEAS FOR INDIAN CITIES
                </span>
              </div>
              <div className="w-full lg:w-[216px] h-[183px] flex-shrink-0">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2F29de4e1bfdde4ee4ae1ecd021e2719ff?format=webp&width=800"
                  alt="Urban Planning System Floorspace Analysis"
                  className="w-full h-full object-cover rounded"
                />
              </div>
            </a>

            <div className="w-full h-[2px] bg-cupdf-bottom-gray"></div>

            {/* Article 2 - #2 Urban Planning Knowledge */}
            <a 
              href="https://coecept.substack.com/p/2-urban-planning-knowledge-urban"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 hover:opacity-90 transition-opacity"
            >
              <div className="flex flex-col gap-8 lg:w-[436px]">
                <div className="flex flex-col gap-2">
                  <h4 className="text-cupdf-black font-mada text-xl lg:text-2xl font-bold max-w-[416px]">
                    #2: Urban Planning Knowledge | Urban Morphologies | Order Without Design
                  </h4>
                  <p className="text-cupdf-gray font-mada text-base font-normal max-w-[436px]">
                    An essay on reimagining the urban planning system, an insight on the relationship between urban form, floorspace…
                  </p>
                </div>
                <span className="text-cupdf-gray font-mada text-sm font-normal">
                  MAR 21 • IDEAS FOR INDIAN CITIES
                </span>
              </div>
              <div className="w-full lg:w-[216px] h-[183px] flex-shrink-0">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F990cc236d45b417a8db7a4bc650260df%2Fff3ab99cd6c84be6ba68f64638241c9c?format=webp&width=800"
                  alt="Urban Planning Knowledge and Morphologies"
                  className="w-full h-full object-cover rounded"
                />
              </div>
            </a>

            <div className="w-full h-[2px] bg-cupdf-bottom-gray"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
