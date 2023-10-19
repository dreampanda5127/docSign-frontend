import React from "react";
import Heading, {
  HeadingHero,
  SubHeading,
  SubHeading2,
} from "../../component/heading/Heading";
import TestimonialCard from "../../component/card/TestimonialCard";
import { ButtonSecondary } from "../../component/Button/Button";
import FIndMoreCard from "../../component/card/FIndMoreCard";
import { Fshd101_Content } from "../../Contents/Fshd101Content";

const Fshd101 = () => {
  const fshd101 = Fshd101_Content.fshd101;

  return (
    <>
      {/* fshd hero  */}
      <div
        className="bg-cover bg-center h-64 flex justify-center items-center"
        style={{
          backgroundImage: "url('/images/backgrounds/fshdbg.svg')",
        }}
      >
        <HeadingHero text="FSHD 101" />
      </div>

      {/* Fshd 101  hero bottom  */}

      <div className="section-padding2 py-10">
        <h1 className="text-2xl font-semibold mt-24 p-1">FSHD TYPE 2</h1>
        <div className="flex items-center justify-between  py-5">
          <div className="px-1 max-w-[545px]">
            <SubHeading2 text={fshd101.Desc1} />
          </div>
          <div className="max-w-[594px]">
            <img
              src="/images/fshd/fshd1.svg"
              alt="image"
              className=" max-w-[602px]"
            />
          </div>
        </div>
      </div>

      {/* Key facts  */}

      <div className="">
        <div className="section-padding2 py-4">
          <div className="bg-[#F9F9F9] py-4">
            <div className="my-8 mx-auto max-w-[891px] ">
              <h1 className="text-[16px]  text-center text-[#000000] font-normal ">
                {fshd101.Desc2}
              </h1>
            </div>
          </div>
        </div>

        {/* Stories of Fshd  */}

        <div className="section-padding2 py-4">
          <div className="flex items-center justify-between  py-5">
            <div className="max-w-[594px]">
              <img
                src="/images/fshd/fshd1012.svg"
                alt="image"
                className=" max-w-[602px]"
              />
            </div>

            <div className="px-1 max-w-[545px]">
              <h1 className="text-[35px] font-normal  p-1">
                Genetic mechanism of fshd
              </h1>
              <h1 className="text-[16px] text-left text-[#000000] font-normal">
                {fshd101.Desc3}
              </h1>
            </div>
          </div>
        </div>

        {/* Fshd 101  hero bottom  */}
        <div className="bg-[#F9F9F9]">
          <div className="section-padding2 p-1">
            <h1 className="text-2xl font-normal mt-10 mb-16 p-1 text-center">
              FSHD TYPE 1
            </h1>
            <div className="flex items-center justify-between  py-5">
              <div className="px-1 max-w-[545px]">
                <SubHeading2 text={fshd101.Desc1} />
              </div>
              <div className="max-w-[594px]">
                <img
                  src="/images/fshd/noFshd.svg"
                  alt="image"
                  className=" max-w-[602px]"
                />
              </div>
            </div>
          </div>

          {/* Key facts  */}

          {/* Stories of Fshd  */}

          <div className="section-padding2 py-10">
            <div className="flex items-center justify-between  py-5">
              <div className="max-w-[594px]">
                <img
                  src="/images/fshd/fshdType.svg"
                  alt="image"
                  className=" max-w-[602px]"
                />
              </div>

              <div className="px-1 max-w-[545px]">
                <h1 className="text-[16px] text-[#000000] font-normal"></h1>
                <SubHeading2 text={fshd101.Desc1} />
              </div>
            </div>
          </div>
        </div>

        {/* What is Fshd1*/}
      </div>
      {/* Stories of Fshd  */}

      <div className="section-padding2 py-10">
        <h1 className="text-2xl font-normal mt-10 mb-16 p-1 text-center">
          FSHD TYPE 2
        </h1>
        <div className="flex items-center justify-between  py-5">
          <div className="px-1 max-w-[545px]">
            <h1 className="text-[16px] text-[#000000] font-normal">
              FSHD type 2 was characterised when a large family was found with
              FSHD symptoms indistinguishable from FSHD1, but without the
              contraction of the D4Z4 domain on chromosome 4. People with FSHD2
              (5% of cases) have more than 11 D4Z4 units like people without
              FSHD. The defect in FSHD2 was found to be in a gene called
              Structural Maintenance of Chromosomes Hinge Domain Containing 1
              (SMCHD1). This gene acts as a lock for regions on the genome, in
              people without FSHD this protein is keeping regions like the one
              that contains the DUX4 protein, closed. Mutations in SMCHD1 lead
              to a smaller amount of this protein being produced. Less protein
              means less repression on regions of the genome that are usually
              closed. This includes the D4Z4 region causing DUX4 to be expressed
              where it is able to cause the same types of damage to muscle cells
              observed in FSHD1. FSHD Global will continue to update this page
              as discoveries are made. Research in this area is progressing very
              quickly. If you would like to be kept up to date on new research
              in FSHD please subscribe to our Monthly newsletter ‘Progress’.
              This newsletter contains summaries of recently published research
              and updates from FSHD Global funded research along with updates
              from the FSHD Global community.
            </h1>
            {/* <SubHeading2 text={fshd101.Desc1} /> */}
          </div>
          <div className="max-w-[594px]">
            <img
              src="/images/fshd/fshdtype2.svg"
              alt="image"
              className=" max-w-[602px]"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Fshd101;
