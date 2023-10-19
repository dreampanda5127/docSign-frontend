import React from "react";
import OurServicesCard from "../../component/card/OurServicesCard";
import icon1 from "../../assets/icons/1_ourservice.png";
import icon2 from "../../assets/icons/2_ourservice.png";
import icon3 from "../../assets/icons/3_ourservice.png";
import icon4 from "../../assets/icons/4_ourservice.png";
import icon5 from "../../assets/icons/5_ourservice.png";
import icon6 from "../../assets/icons/6_ourservice.png";
const Services = () => {
  return (
    <>
      <div className="service_hero"></div>
      <div className="px-[10px] py-8">
        <div className="section-padding2 flex  mb-6 md:mb-12 mt-4 flex-col gap-4">
          <h1 className="md:text-[38px] text-[30px] whitespace-nowrap font-[600]">
            Our Services
          </h1>
          <span className="text-[15px] text-slate_c-500 md:text-[16px]">
            CBIT specializes in providing quality IT solutions and services to
            small and medium businesses. We help our customers compete and grow
            while keep cost low.
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 section-padding2 gap-3 md:gap-10 ">
          <OurServicesCard
            imgUrl={icon1}
            title="Backups & Recovery"
            subTitle="Managed backups is critical to ensuring your data is protected from damage, loss, equipment failures and more. Recovery is just as important. With CBIT's managed backup solution you can be back up and running in less than an hour."
          />
          <OurServicesCard
            imgUrl={icon2}
            title="Managed Security"
            subTitle="Standard anti-virus and a simple firewall are not enough any more. Real security requires a layered appoarched balanced by risk & cost."
          />
          <OurServicesCard
            imgUrl={icon3}
            title="Hosted Voip"
            subTitle="Hosted VoIP can save you up to 40% on your telephone bill. CBIT offers VoIP business service with high definition audio and advanced features like voicemail-to-text, mobile app, web based faxing and much more!"
          />
          <OurServicesCard
            imgUrl={icon4}
            title="High Speed Business Fiber Internet"
            subTitle="Hosted VoIP can save you up to 40% on your telephone bill. CBIT offers VoIP business service with high definition audio and advanced features like voicemail-to-text, mobile app, web based faxing and much more!"
          />
          <OurServicesCard
            imgUrl={icon5}
            title="Managed Workstations & Servers"
            subTitle="Hosted VoIP can save you up to 40% on your telephone bill. CBIT offers VoIP business service with high definition audio and advanced features like voicemail-to-text, mobile app, web based faxing and much more!"
          />
          <OurServicesCard
            imgUrl={icon6}
            title="Customer Service"
            subTitle="Hosted VoIP can save you up to 40% on your telephone bill. CBIT offers VoIP business service with high definition audio and advanced features like voicemail-to-text, mobile app, web based faxing and much more!"
          />
        </div>
        <h1 className="md:text-[28px] text-[24px] font-[500] text-center text-black_c-600 section-padding2 py-16">
          To inquire about any of our services drop us an email or give us a
          call. We look forward to hearing from you. -CBIT Team
        </h1>
      </div>
    </>
  );
};

export default Services;
