export default function OurApproachSection() {
  return (
    <section className="w-full bg-white px-4 lg:px-[84px] py-12 lg:py-[70px]">
      <div className="w-full max-w-[1112px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-3 mb-10">
          <div className="w-full h-[2px] bg-cupdf-red"></div>
          <h2 className="text-cupdf-red font-mada text-base font-bold tracking-wide">
            OUR APPROACH
          </h2>
        </div>

        {/* Quote */}
        <blockquote className="text-cupdf-red font-mada text-2xl lg:text-[40px] lg:leading-[45px] font-normal">
          "We create knowledge, support reform initiatives, and build professional capacity to improve the practice of urban planning and design in India."
        </blockquote>
      </div>
    </section>
  );
}
