import React from "react";
import { ButtonPrimary } from "../Button/Button";

const VoipPricingCard = () => {
  return (
    <div className="mb-6 lg:mb-0 lg:w-2/4">
      <div className="block h-full rounded-xl bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] ">
        <div className="bg-[#2273e4] h-2 rounded-t-xl"></div>
        <div className="border-b-2 border-neutral-100 border-opacity-100  text-center dark:border-opacity-10">
          <p className="mb-4 text-sm uppercase">
            <h1 className="text-[24px] font-[500] text-center text-black px-14 py-8">
              Guaranteed Savings!
            </h1>
          </p>
          <h3 className="mb-6 text-2xl bg-[#0099da] py-4 mx-[10px]">
            <strong className="text-[#fff]">
              20% Savings <br />
            </strong>
            <small className="text-sm text-[#fff]">from current bill</small>
          </h3>
        </div>
        <div className="p-6">
          <ol className="list-inside">
            <li className="mb-4 flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="mr-3 h-5 w-5 text-primary dark:text-primary-400"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Unlimited Minutes
            </li>
            <li className="mb-4 flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                className="mr-3 h-5 w-5 text-primary dark:text-primary-400"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              US, Canada and International
            </li>
            <li className="mb-4 flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                className="mr-3 h-5 w-5 text-primary dark:text-primary-400"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Calling
            </li>

            <li className="mb-4 flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                className="mr-3 h-5 w-5 text-primary dark:text-primary-400"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Voicemail to Email
            </li>

            <li className="mb-4 flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                className="mr-3 h-5 w-5 text-primary dark:text-primary-400"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Web Based Faxing
            </li>

            <li className="mb-4 flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                className="mr-3 h-5 w-5 text-primary dark:text-primary-400"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              HD Voice
            </li>
          </ol>
          <ButtonPrimary text="CONTACT US" />
        </div>
      </div>
    </div>
  );
};

export default VoipPricingCard;
