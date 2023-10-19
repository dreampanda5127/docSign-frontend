import React from "react";
import Heading, {
  HeadingHero,
  SubHeading,
  SubHeading2,
} from "../../component/heading/Heading";
import { Fshd_Content } from "../../Contents/FshdContent";
import TestimonialCard from "../../component/card/TestimonialCard";
import { ButtonSecondary } from "../../component/Button/Button";
import FIndMoreCard from "../../component/card/FIndMoreCard";

const Fshd = () => {
  const fshd = Fshd_Content.fshd;

  return (
    <>
      {/* fshd hero  */}
      <div
        className="bg-cover bg-center h-64 flex justify-center items-center"
        style={{
          backgroundImage: "url('/images/backgrounds/fshdbg.svg')",
        }}
      >
        <HeadingHero text="What is " text2="FSHD" />
      </div>

      {/* Fshd hero bottom  */}

      <div className="section-padding2 py-10">
        <SubHeading2 text={fshd.FshdBottom} />
        <div className="flex items-center justify-between  py-10">
          <div className="">
            <img
              src="/images/fshd/noFshd.svg"
              alt="landing_image"
              className="transparent-background"
            />
          </div>
          <div className="">
            <img
              src="/images/fshd/fshdType.svg"
              alt="landing_image"
              className="transparent-background" // Apply a CSS className
            />
          </div>
        </div>

        {/* FSHD TYPE 2  */}
        <h1 className="text-2xl font-semibold mt-24 p-1">FSHD TYPE 2</h1>
        <div className="flex items-start justify-between  py-5">
          <div className="max-w-[594px]">
            <img
              src="/images/fshd/fshdtype2.svg"
              alt="image"
              className="transparent-background max-w-[594px]"
            />
          </div>
          <div className="px-1">
            <SubHeading2 text={fshd.FshdType2} />
          </div>
        </div>
      </div>

      {/* Key facts  */}

      <div className="bg-[#F9F9F9] py-8">
        <div className="section-padding2 mt-24">
          <Heading text="Key" text2="Facts" />
          <div className="my-8 mx-auto ">
            <h1 className="text-[16px] text-[#000000] font-normal max-w[1190px]">
              FSHD or Facioscapulohumeral Dystrophy is named for those areas
              where muscle weakness is usually noticeable in patients. Facio
              (face), Scapula (back/shoulder), Humeral(upper arm). However, many
              people experience weakness throughout the skeletal muscle system.{" "}
              <br />
              At the moment there are no treatments and no cure for FSHD. <br />{" "}
              FSHD receives no government funding for research in Australia.{" "}
              <br /> FSHD Global Research Foundation is the largest funder of
              medical research into FSHD outside the USA government. For more
              information on FSHD <br /> Global ResearchFoundation:
              <a href=""> https://fshdglobal.org/about-the-foundation</a>
            </h1>
          </div>
        </div>

        <div className="section-padding2 py-10">
          <div className="flex justify-between  py-10">
            <div className="">
              <img
                src="/images/fshd/keyfactimage.svg"
                className="max-w-[380px]"
                alt="image"
              />
            </div>
            <div className="flex flex-col gap-4 px-10">
              <SubHeading text={fshd.KeyFactTitle1} />
              <div className="flex items-start gap-2">
                <img src="/icons/charm_tick.svg" alt="image" />
                <SubHeading2 text={fshd.KeyFactSubTitle1} />
              </div>

              <div className="flex items-start gap-2">
                <img src="/icons/charm_tick.svg" alt="image" />
                <SubHeading2 text={fshd.KeyFactSubTitle2} />
              </div>

              <div className="flex items-start gap-2">
                <img src="/icons/charm_tick.svg" alt="image" />
                <SubHeading2 text={fshd.KeyFactSubTitle3} />
              </div>

              <SubHeading text={fshd.KeyFactTitle2} />
              <div className="flex items-start gap-2">
                <img src="/icons/charm_tick.svg" alt="image" />
                <SubHeading2 text={fshd.KeyFactSubTitle4} />
              </div>

              <SubHeading text={fshd.KeyFactTitle3} />
              <div className="flex items-start gap-2">
                <img src="/icons/charm_tick.svg" alt="image" />
                <SubHeading2 text={fshd.KeyFactSubTitle5} />
              </div>

              <SubHeading text={fshd.KeyFactTitle4} />
              <div className="flex items-start gap-2">
                <img src="/icons/charm_tick.svg" alt="image" />
                <SubHeading2 text={fshd.KeyFactSubTitle6} />
              </div>

              <div className="flex items-start gap-2">
                <img src="/icons/charm_tick.svg" alt="image" />
                <SubHeading2 text={fshd.KeyFactSubTitle7} />
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <SubHeading2 text={fshd.KeyLinkTitle} />
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <a className="text-[16px] text-primary font-normal">
              FSHD – Clinical Consensus on Diagnosis and Management
            </a>
            <a className="text-[16px] text-primary font-normal">
              FSHD – Guide for Living with FSHD
            </a>
            <a className="text-[16px] text-primary font-normal">
              FSHD – Guide for Allied Health Professionals
            </a>
            <a className="text-[16px] text-primary font-normal">
              FSHD – Resource for Primary Care Doctors
            </a>
          </div>
        </div>
      </div>

      {/* Stories of Fshd  */}

      <div className="bg-[#F9F9F9] py-8">
        <div className="section-padding2 mt-24">
          <Heading text="Stories of" text2="FSHD" />
          <div className="mt-10">
            <SubHeading2 text={fshd.StoriesFshdTitle} />
          </div>
          <div className="my-16 mx-auto ">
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

      {/* What is Fshd1*/}
      <div className="bg-[#F9F9F9] py-8">
        <div className="flex items-start justify-between section-padding2 ">
          <div className="">
            <div className="max-w-[435px] flex flex-col gap-10 mb-6">
              <Heading text="What is" text2="FSHD1" />
              <SubHeading2 text={fshd.fshd1} />
            </div>
            <ButtonSecondary text="Read More" />
          </div>
          <div className="">
            <img
              src="/images/fshd/fshd1.svg"
              alt="image"
              className="max-w-[577px]"
            />
          </div>
        </div>
      </div>

      {/* Infantile  FSHD  */}
      <div className="section-padding2 py-8">
        <div className="py-8">
          <div className="py-6">
            <Heading text="Infantile" text2="FSHD" />
          </div>

          <SubHeading2
            text="Infantile FSHD is the name given to FSHD that manifests early in life when weakness is evident in childhood or infancy. This is also called early onset FSHD or paediatric FSHD. Infantile FSHD is a much rarer condition than the adult onset FSHD.
Infantile FSHD tends to be more severe compared to the adult condition. Many children with the condition experience a faster and more severe decline in muscle function. Hearing and sight complications are also more prevalent.
While much is known about the adult form of FSHD the infantile form is less well known. FSHD Global supports a multinational trial into infantile FSHD being conducted through the cooperative international neuromuscular research group. This trial is characterising infantile FSHD and following a group of children through time in order to better understand how and why the infant form of FHSD differs from the adult form. The trial is also identifying potential targets for drug discovery. For more information on the results of this trial please see our page dedicated to this study.
"
          />
        </div>

        <div className="flex items-start justify-between ">
          <div className="">
            <div className=" flex flex-col gap-10 mb-6 w-[556px]">
              <SubHeading2 text={fshd.infantile} />
            </div>
            <ButtonSecondary text="Read More" />
          </div>
          <div className="">
            <img
              src="/images/fshd/infinate.svg"
              alt="landing_image"
              className="w-[497px]"
            />
          </div>
        </div>
      </div>

      {/* Find More*/}
      <div className="bg-[#F9F9F9] py-8 section-padding2">
        <div className="flex items-start justify-center section-padding2 py-6 mb-6">
          <Heading text="Find" text2="More" />

         
        </div>
        <div className="grid grid-cols-4">
            <FIndMoreCard imageUrl="/images/fshd/findmore1.svg" title="Diagnosis"/>
            <FIndMoreCard imageUrl="/images/fshd/findmore2.svg" title="Finding care"/>
            <FIndMoreCard imageUrl="/images/fshd/findmore3.svg" title="FAQ"/>
            <FIndMoreCard imageUrl="/images/fshd/findmore4.svg" title="Signs & symptoms"/>
            <FIndMoreCard imageUrl="/images/fshd/findmore5.svg" title="Managing your health"/>
          </div>
      </div>
    </>
  );
};

export default Fshd;
