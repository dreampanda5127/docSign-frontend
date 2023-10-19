import React from "react";

export const ButtonPrimary = ({ text }) => {
  return (
    <>
      <button
        type="submit"
        className="flex w-full text-[16px] py-2.5 text-center items-center justify-center rounded-md bg-primary px-3 text-sm font-semibold leading-6 text-white shadow-sm  hover:border-2 hover:border-primary focus-visible:outline focus-visible:outline-2 "
      >
        {text}
      </button>
    </>
  );
};

export const ButtonSecondry = ({ text }) => {
  return (
    <>
      <button
        type="submit"
        className="flex w-full text-[16px] py-2.5 justify-center rounded-md bg-transpartent border-2 border-primary px-3 text-sm font-bold leading-6 text-paste_c-600 shadow-sm hover:bg-primary focus-visible:outline focus-visible:outline-2 "
      >
        {text}
      </button>
    </>
  );
};

  