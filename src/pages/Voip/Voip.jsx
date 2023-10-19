import React from "react";
// import OurServicesCard from "../../component/card/OurServicesCard";
import VoipCard from "../../component/card/VoipCard";
import VoipPricingCard from "../../component/card/VoipPricingCard";
import Accordion from "./Accordion";

import icon1 from "../../assets/icons/1_hostedvoip.png";

import icon2 from "../../assets/icons/2_hostedvoip.png";
import icon3 from "../../assets/icons/3_hostedvoip.png";

const Voip = () => {
  return (
    <>
      <div className="voip_hero"></div>
      <div className=" py-10">
        <div className="section-padding2 flex  mb-12 mt-4 flex-col gap-12">
          <h1 className="text-2xl text-slate_c-600 md:text-4xl font-[600] md:text-[38px] text-[30px]">
            Benefits of Hosted VoIP
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 section-padding2 gap-10 mx-[10px]">
          <VoipCard
            imgUrl={icon1}
            title="Lower Cost"
            subTitle="Savings of 20% to 40% is common for CBIT customers who made the switch to Voice over IP (VoIP). Traditional telephone service and equipment is expensive. Make the switch today and start saving."
          />
          <VoipCard
            imgUrl={icon3}
            title="Advanced Features"
            subTitle="VoIP service from CBIT comes packed with standard and advanced features at no additional cost. See below for a detailed list."
          />
          <VoipCard
            imgUrl={icon3}
            title="Local Support"
            subTitle="Tired of being on hold when you need help? Can't wait weeks for onsite technical support? We provide local support for Yakima, Wapato, Toppenish, Sunnyside, Prosser, Richland, Kennewick, Pasco and Walla Walla."
          />
        </div>

        <div className="section-padding2 px-[10px]">
          <div className="bg-black rounded-md">
            <h1 className="lg:text-[24px] md:text-[22px] text-[18px] font-[500] text-center text-[#fff] px-14 py-16">
              With CBIT as your Hosted VoIP Provider, you'll work with a team of
              experts who care about your business as much as you do. If
              something goes wrong, you'll get fast access to a committed
              support team.
            </h1>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-around gap-8 section-padding2 py-24">
          <VoipPricingCard />
          <VoipPricingCard />
        </div>
        <div className="py-10 section-padding2">
          <div className="bg-cover bg-center section-padding2 void_middle_bg">
            <div className="text-white px-[19px] md:text-[28px] text-[24px] font-[500]  text-center ">
              Minimum 20% savings Guaranteed! <br />
              You always get the lowest price!
            </div>
          </div>
        </div>
        <h1 className="text-black_c-500 lg:text-[28px] md:text-[24px] text-[19px] font-[500] text-center px-14 py-4">
          VoIP Detailed Feature List
        </h1>
        <div className="grid gap-5 section-padding2 mx-auto p-4">
          <Accordion
            title="Business Features - Increase personal and team efficiency"
            contentTitle="Anonymous Call Rejection - "
            content="Reject calls from anonymous parties. The user’s phone does not ring and there is no indication strong>Anonymous Call Rejection – Reject calls from anonymous parties. The user’s phone does not ring and there is no indication of the attempted call. Callers are notified that the called party is not accepting calls from restricted callers."
          />
        </div>
        <h1 className="md:text-[28px] text-[24px] font-[500] text-center text-black section-padding2 py-16">
          To inquire about any of our services drop us an email or give us a
          call. We look forward to hearing from you. -CBIT Team
        </h1>
      </div>
    </>
  );
};

export default Voip;
