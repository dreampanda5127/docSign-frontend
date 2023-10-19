import React from 'react';

const Input = ({  label, placeholder }) => {
  return (
    <div>
      <label
        // htmlFor={id}
        className="block sm:text-[16px] text-[12px] font-medium leading-6 text-[#FFF]"
      >
        {label}
      </label>
      <div className="">
        <input
        //   id={id}
          name={name}
          type="text"
          placeholder={placeholder}
          className="block w-full sm:text-[16px] text-[12px] p-2 border-0 py-3 rounded-[10px] shadow-sm placeholder:text-[#B8ACB5] focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
        />
      </div>
    </div>
  );
};

export default Input;
