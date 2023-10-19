import React from "react";
import Heading, {
  HeadingHero,
  SubHeading,
  SubHeading2,
} from "../../component/heading/Heading";
import { About_Content } from "../../Contents/AboutContent";
import TestimonialCard from "../../component/card/TestimonialCard";

const OurTerms = () => {
  const about = About_Content.about;

  return (
    <>
      {/* hero about section */}
      <div
        className="bg-cover bg-center h-64 flex justify-center items-center"
        style={{
          backgroundImage: "url('/images/backgrounds/ourtermbg.svg')",
        }}
      >
        <HeadingHero text="Our" text2="Terms" />
      </div>

      {/* Scientific committee  */}
      <div className="section-padding2 mt-24">
        <Heading text="Scientific" text2="committee" />
        <div className="my-24 mx-auto ">
          <section className="mb-32 text-center">
            <div className="grid md:grid-cols-4 lg:gap-12">
              <TestimonialCard />
              <TestimonialCard />
              <TestimonialCard />
              <TestimonialCard />
              <TestimonialCard />
            </div>
          </section>
        </div>
      </div>

      {/* Scientific Advisory Board */}
      <div className="bg-[#F9F9F9] py-8">
        <div className="section-padding2 mt-24">
          <Heading text="Scientific" text2=" Advisory Board" />
          <div className="my-24 mx-auto ">
            <section className="mb-32 text-center">
              <div className="grid md:grid-cols-4 lg:gap-12">
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
              </div>
            </section>
          </div>
        </div>
      </div>
      {/* Patrons  */}
      <div className="section-padding2 mt-10">
        <Heading text="Patrons" />
        <div className="my-24 mx-auto ">
          <section className="mb-32 text-center">
            <div className="grid md:grid-cols-4 lg:gap-12">
              <TestimonialCard />
              <TestimonialCard />
              <TestimonialCard />
            </div>
          </section>
        </div>
      </div>
      {/* Ambassadors */}
      <div className="bg-[#F9F9F9] py-8">
        <div className="section-padding2 mt-24">
          <Heading text="Ambassadors" />
          <div className="my-24 mx-auto ">
            <section className="mb-32 text-center">
              <div className="grid md:grid-cols-4 lg:gap-12">
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
                <TestimonialCard />
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* State Branches  */}
      <div className="section-padding2 mt-10">
        <Heading text="State" text2="Branches" />
        <div className="my-24 mx-auto ">
          <section className="mb-32 text-center">
            <div className="grid md:grid-cols-4 lg:gap-12">
              <TestimonialCard />
              <TestimonialCard />
              <TestimonialCard />
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default OurTerms;
