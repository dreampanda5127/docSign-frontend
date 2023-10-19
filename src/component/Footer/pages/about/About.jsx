import React from "react";
import Heading, {
  HeadingHero,
  SubHeading,
  SubHeading2,
} from "../../component/heading/Heading";
import { About_Content } from "../../Contents/AboutContent";
import TestimonialCard from "../../component/card/TestimonialCard";

const About = () => {
  const about = About_Content.about;

  return (
    <>
      {/* hero about section */}
      <div
        className="bg-cover bg-center h-64 flex justify-center items-center"
        style={{
          backgroundImage: "url('/images/backgrounds/aboutbg.svg')",
        }}
      >
        <HeadingHero text="About the " text2="Foundation" />
      </div>
      {/* hero about section end */}

      {/* Our Focus */}
      <div className="">
        <div className="flex  justify-between section-padding2 py-10">
          <div className="max-w-[550px]">
            <div className="max-w-[600px] flex flex-col gap-10 h-[432px]">
              <SubHeading2 text={about.AboutDesc} />
              <div className="flex items-end">
                <a className="flex items-center gap-4">
                  <h5 className="mb-2 text-[21px] font-normal tracking-tight text-primary">
                    Read More
                  </h5>
                  <img src="/icons/downarrow.svg" alt="arrow" />
                </a>
              </div>
            </div>
          </div>
          <div className="max-w-[636px]">
            <img
              src="/images/about/aboutherobottom.svg"
              alt="landing_image"
              className="transparent-background" // Apply a CSS className
            />
          </div>
        </div>
      </div>

      {/* Our Focus End */}

      {/* Our Focus */}
      <div className="bg-[#F9F9F9] ">
        <div className="flex items-center justify-between section-padding2 py-10">
          <div className="max-w-[550px]">
            <div className="max-w-[600px] flex flex-col gap-10 h-[432px]">
              <Heading text="Our" text2="Focus" />
              <SubHeading2 text={about.OurFocus} />
            </div>
          </div>
          <div className="max-w-[636px]">
            <img
              src="/images/about/ourfocus.svg"
              alt="landing_image"
              className="transparent-background" // Apply a CSS className
            />
          </div>
        </div>
      </div>

      {/* Our Focus End */}

    {/* Board of Direction  */}
      <div className="section-padding2 mt-24">
        <Heading text="Board of" text2="Directors" />
        <div className="my-24 mx-auto ">
          <section className="mb-32 text-center">
            <div className="grid md:grid-cols-4 lg:gap-12">
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
            </div>
          </section>
        </div>
      </div>

{/* core teams  */}
      <div className="section-padding2 mt-10">
        <Heading text="Core" text2="Team" />
        <div className="my-24 mx-auto ">
          <section className="mb-32 text-center">
            <div className="grid md:grid-cols-4 lg:gap-12">
              <TestimonialCard/>
              <TestimonialCard/>
              <TestimonialCard/>
            
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default About;
