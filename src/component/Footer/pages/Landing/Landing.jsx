import { useState } from "react";
import { Home_Content } from "../../Contents/HomeContent";
import { ButtonLight, ButtonSecondary } from "../../component/Button/Button";
import { ReactComponent as RightArrow } from "../../assets/icons/rightArrow.svg";
import Heading, { SubHeading } from "../../component/heading/Heading";
import Card from "../../component/card/Card";
import LandingLetsStartCard from "../../component/card/LandingLetsStartCard";
import EventCard from "../../component/card/EventCard";

/* import { RightArrow } from "../../assets/icons/rightArrow.svg"; */
function Landing() {
  const [count, setCount] = useState(0);
  const landing = Home_Content.landing;
  return (
    <>
      <section
        className=" bg-white w-full min-h-screen overflow-x-hidden
      section-padding xl:pt-[58px] pt-[30px]
    "
      >
        <div className="flex md:flex-row flex-col-reverse xl:gap-10 lg:gap-3  2xl:items-center max-w-6xl mx-auto">
          {/* content */}

          <div className="md:w-1/2 flex flex-col gap-7 mt-20">
            {/* texts */}
            <div className=" uppercase leading-5  lg:max-w-[530px] 2xl:max-w-[90%]  ">
              <h2 className="text-black_c-400 text-center mb-4 w-72 bg-gray-200 rounded-xl text-sm lg:text-base xl:text-lg font-medium ">
                {landing.subTitle}
              </h2>
              <h2 className="xl:text-[34px] leading-[40px] lg:text-3xl md:text-2xl text-base font-semibold">
                {landing.title}
              </h2>
            </div>
            {/* end texts */}
            {/* buttons */}
            <div className="flex sm:gap-1 gap-3 flex-wrap">
              <ButtonSecondary text={landing.btn1Text} />
              <div>
                <ButtonLight text={landing.btn2Text} icon={true} />
              </div>
            </div>
            {/*end of buttons */}
          </div>
          {/*end content */}

          {/* image */}
          <div className=" relative md:w-1/2">
            <img
              src="/images/Landing-Arrow.svg"
              alt="landing_arrow"
              className="absolute w-[8rem] sm:w-[150px]   lg:w-[250px] xl:-top-[18%] xl:-left-[25%] lg:-top-[27%] lg:-left-[25%]  md:-left-[28%] -top-[15%] -left-[30%]"
            />
            <img
              src="/images/Landing-Image.svg"
              alt="landing_image"
              className="min-w-full "
            />
          </div>
          {/* end image */}
        </div>
        {/* banner image */}
        <div className="flex justify-center mt-24">
          <img src="/images/landing/banner.svg" alt="landing_image" />
        </div>
      </section>

      {/* about page */}

      <div className="flex justify-between section-padding2 py-24">
        <div className="max-w-[457px]">
          <img src="/images/landing/about_image.svg" alt="landing_image" />
        </div>
        <div className="max-w-[620px] p-2">
          <div className="max-w-[600px] flex flex-col justify-between  h-[432px]">
            <Heading text="About" text2="Us" />
            <SubHeading text={landing.titleAbout} />
            <div>
              <ButtonSecondary text={landing.buttonTitle} />
            </div>
          </div>
        </div>
      </div>

      {/* About page End */}

      <div className="bg-[#F9F9F9] py-20">
        <div className=" mb-8 flex justify-center">
          <Heading text="Our" text2="Mission" />
        </div>

        <div className="bg-black py-10 mx-36 rounded-xl flex items-center px-16">
          <img src="/icons/ourmissionicon1.svg" alt="landing_image" />

          <SubHeading
            text={landing.ourMissionTitle}
            color="white"
            centerText={true}
          />
          <img src="/icons/ourmissionicon2.svg" alt="landing_image" />
        </div>
      </div>

      {/* lets gets started  */}
      <div className="py-20">
        <div className=" mb-8 flex justify-center">
          <Heading text="Let's Get" text2="Started" />
        </div>

        <div className=" py-10 mx-36 rounded-xl grid xl:grid-cols-5 grid-cols-3 gap-32 px-1">
          <div className="flex items-center flex-col">
            <img
              src="/images/landing/step.svg"
              alt="landing_image"
              className="w-[134px] mb-4"
            />
            <Card
              icon="/icons/getstart1.svg"
              headerText={landing.LetsStartTitle}
              subheaderText={landing.LetsStartSubTitle}
            />
          </div>

          <div className="flex items-center flex-col">
            <img
              src="/images/landing/step2.svg"
              alt="landing_image"
              className="w-[134px] mb-4"
            />
            <Card
              icon="/icons/getstart2.svg"
              headerText={landing.LetsStartTitle2}
              subheaderText={landing.LetsStartSubTitle2}
            />
          </div>

          <div className="flex items-center flex-col">
            <img
              src="/images/landing/step3.svg"
              alt="landing_image"
              className="w-[134px] mb-4"
            />
            <Card
              icon="/icons/getstart3.svg"
              headerText={landing.LetsStartTitle3}
              subheaderText={landing.LetsStartSubTitle3}
            />
          </div>

          <div className="flex items-center flex-col">
            <img
              src="/images/landing/step4.svg"
              alt="landing_image"
              className="w-[134px] mb-4"
            />
            <Card
              icon="/icons/getstart4.svg"
              headerText={landing.LetsStartTitle4}
              subheaderText={landing.LetsStartSubTitle4}
            />
          </div>

          <div className="flex items-center flex-col">
            <img
              src="/images/landing/step5.svg"
              alt="landing_image"
              className="w-[134px] mb-4"
            />
            <Card
              icon="/icons/getstart5.svg"
              headerText={landing.LetsStartTitle5}
              subheaderText={landing.LetsStartSubTitle5}
            />
          </div>

          {/* this is end of let's Get Started Card  */}
        </div>
        <div className="bg-primary grid grid-cols-2 gap-10 py-20">
          <LandingLetsStartCard
            title={landing.LandingLetsStartCardTitle1}
            description={landing.LandingLetsStartCardDesc1}
            iconImage="/icons/getstarticon1.svg"
          />

          <LandingLetsStartCard
            title={landing.LandingLetsStartCardTitle2}
            description={landing.LandingLetsStartCardDesc2}
            iconImage="/icons/getstarticon2.svg"
          />

          <LandingLetsStartCard
            title={landing.LandingLetsStartCardTitle3}
            description={landing.LandingLetsStartCardDesc3}
            iconImage="/icons/getstarticon3.svg"
          />
          <LandingLetsStartCard
            title={landing.LandingLetsStartCardTitle4}
            description={landing.LandingLetsStartCardDesc4}
            iconImage="/icons/getstarticon4.svg"
          />

          <LandingLetsStartCard
            title={landing.LandingLetsStartCardTitle5}
            description={landing.LandingLetsStartCardDesc5}
            iconImage="/icons/getstarticon5.svg"
          />

          <LandingLetsStartCard
            title={landing.LandingLetsStartCardTitle6}
            description={landing.LandingLetsStartCardDesc6}
            iconImage="/icons/getstarticon6.svg"
          />

          <LandingLetsStartCard
            title={landing.LandingLetsStartCardTitle6}
            description={landing.LandingLetsStartCardDesc6}
            iconImage="/icons/getstarticon7.svg"
          />

          <LandingLetsStartCard
            title={landing.LandingLetsStartCardTitle6}
            description={landing.LandingLetsStartCardDesc6}
            iconImage="/icons/getstarticon8.svg"
          />
        </div>
      </div>
      <div className="h-screen">
        <div className="mb-8 flex justify-center">
          <Heading text="News &" text2="Events" />
        </div>
        <div className="grid grid-cols-3 mt-24 section-padding2 gap-5">
          <EventCard
            title={landing.EventTitle1}
            date="13/02/2023"
            imageUrl="/images/landing/EventCard1.svg"
          />

          <EventCard
            title={landing.EventTitle2}
            date="13/02/2023"
            imageUrl="/images/landing/EventCard2.svg"
          />

          <EventCard
            title={landing.EventTitle3}
            date="13/02/2023"
            imageUrl="/images/landing/EventCard3.svg"
          />
        </div>
      </div>
    </>
  );
}

export default Landing;
