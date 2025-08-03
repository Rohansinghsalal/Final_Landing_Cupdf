export default function FeaturedWorksSection() {
  return (
    <section className="w-full bg-white px-4 lg:px-[84px] py-12">
      <div className="w-full max-w-[1112px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-3 mb-12">
          <div className="w-full h-[2px] bg-cupdf-red"></div>
          <h2 className="text-cupdf-red font-mada text-base font-bold tracking-wide">
            FEATURED WORKS
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-[23px]">
          {/* Project 1 */}
          <div className="flex flex-col gap-5 lg:w-[340px]">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/6370d67673483d65869827e883101214e8266e61?width=680"
              alt="Study of Urban Morphology"
              className="w-full h-[200px] object-cover"
            />
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-6">
                <h3 className="text-cupdf-black font-mada text-2xl lg:text-[40px] lg:leading-[45px] font-normal">
                  Study of Urban Morphology
                </h3>
                <p className="text-cupdf-gray font-mada text-base font-normal">
                  A documentation and analysis of diverse urban morphologies (1sq.km. each) across Indian cities to understand land use patterns and their impact on quality of life.
                </p>
              </div>
              <div className="flex flex-col justify-center items-start gap-0.5 w-[115px]">
                <span className="text-cupdf-black font-mada text-xs font-normal">
                  Read More
                </span>
                <div className="w-[115px] h-[3px] bg-cupdf-black"></div>
              </div>
            </div>
          </div>

          {/* Vertical Divider */}
          <div className="hidden lg:block w-[2px] h-[474px] bg-[#D6D2D2] flex-shrink-0"></div>

          {/* Project 2 */}
          <div className="flex flex-col gap-5 lg:w-[340px]">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/e8c2b57f2589f6c9043655fe4500917f5805e89a?width=680"
              alt="Figure Grounds of Indian Cities"
              className="w-full h-[200px] object-cover"
            />
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-6">
                <h3 className="text-cupdf-black font-mada text-2xl lg:text-[40px] lg:leading-[45px] font-normal">
                  Figure Grounds of Indian Cities
                </h3>
                <p className="text-cupdf-gray font-mada text-base font-normal">
                  A digital repository of maps of Indian cities, providing spatial data to support a deeper understanding of the form and structure of cities.
                </p>
              </div>
              <div className="flex flex-col justify-center items-start gap-0.5 w-[115px]">
                <span className="text-cupdf-black font-mada text-xs font-normal">
                  Read More
                </span>
                <div className="w-[115px] h-[3px] bg-cupdf-black"></div>
              </div>
            </div>
          </div>

          {/* Vertical Divider */}
          <div className="hidden lg:block w-[2px] h-[474px] bg-[#D6D2D2] flex-shrink-0"></div>

          {/* Project 3 */}
          <div className="flex flex-col gap-5 lg:w-[340px]">
            <div className="w-full h-[200px] bg-[#C4C4C4] flex items-center justify-center">
              <span className="text-cupdf-red font-mada text-2xl lg:text-[40px] lg:leading-[45px] font-normal text-center">
                Coming soon
              </span>
            </div>
            <div className="flex flex-col gap-12">
              <div className="flex flex-col gap-6">
                <h3 className="text-cupdf-black font-mada text-2xl lg:text-[40px] lg:leading-[45px] font-normal">
                  Other Projects
                </h3>
                <p className="text-cupdf-gray font-mada text-base font-normal">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the .
                </p>
              </div>
              <div className="flex flex-col justify-center items-start gap-0.5 w-[115px]">
                <span className="text-cupdf-black font-mada text-xs font-normal">
                  Read More
                </span>
                <div className="w-[115px] h-[3px] bg-cupdf-black"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
