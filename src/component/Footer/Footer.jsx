import { FooterContent } from "../../Contents/FooterContent";
import { ButtonSecondary } from "../Button/Button";
import { ReactComponent as PhoneIcon } from "../../assets/icons/phone-icon.svg";
import { ReactComponent as EmailIcon } from "../../assets/icons/email-icon.svg";
import { ReactComponent as DownArrow } from "../../assets/icons/downArrowTitle.svg";
export const Footer = () => {
  return (
    <footer
      className="bg-black py-[45px] section-padding text-white flex flex-col md:flex-row gap-[55px]
    md:justify-around md:items-center
    "
    >
      <div
        className="flex flex-col md:items-center    gap-[55px] md:order-2 
     "
      >
        <div className="relative">
          <DownArrow className="absolute -bottom-7 sm:top-10 md:top-20 lg:top-25 xl:top-10 -left-[5%] xl:-left-[2%] h-30 " />
          <h2 className="text-[35px] md:text-[60px] ml-10 font-semibold leading-[120%]">
            Signup for <span className="text-secondary">Newsletter</span>
          </h2>
        </div>
        <form className="flex flex-col gap-3 max-w-[50rem]">
          <span className="flex flex-col md:flex-row gap-3">
            <input
              className="w-full py-[21px] px-[24px] placeholder-dark/60  rounded-full"
              placeholder="First Name"
            />
            <input
              className="w-full py-[21px] px-[24px] placeholder-dark/60  rounded-full"
              placeholder="Last Name"
            />
          </span>
          <input
            className="w-full py-[21px] px-[24px] placeholder-dark/60  rounded-full"
            placeholder="Password"
          />

          <button className="py-5 px-[30px] bg-secondary rounded-full">
            Subscribe
          </button>
        </form>
      </div>
      {/* form end */}
      {/* content start */}
      <section className="">
        <div>
          <ul>
            {FooterContent.footerList.map((list, index) => (
              <a href={list.link} key={index}>
                <li className="font-medium leading-[26px]">{list.title}</li>
              </a>
            ))}
          </ul>
        </div>
        <div className="flex flex-col ">
          <h4 className="font-semibold text-2xl mb-4">Contact</h4>
          <div className="space-y-5">
            <span className="flex gap-3">
              <PhoneIcon className="w-6 h-6" />
              02 8007 7037
            </span>
            <span className="flex gap-3">
              <EmailIcon className="w-6 h-6" />
              admin@fshdglobal.org
            </span>
          </div>
        </div>
        <div className="flex flex-col ">
          <h4 className="font-semibold text-2xl mb-4">Connect with us</h4>
          <ul className="flex gap-3">
            {FooterContent.socialList.map((social, index) => (
              <a href={social.url} key={index}>
                <li>
                  <img
                    src={social.icon}
                    alt="social-icon"
                    className="w-5 h-5"
                  />
                </li>
              </a>
            ))}
          </ul>
        </div>
      </section>
    </footer>
  );
};
export default Footer;
