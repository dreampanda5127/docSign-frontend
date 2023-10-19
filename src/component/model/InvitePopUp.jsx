import React from 'react';

const InvitePopup = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white w-1/2 p-4 rounded-lg">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800">
          X
        </button>
        <div>
      <label
        // htmlFor={id}
        className="block sm:text-[16px] text-[12px] font-medium leading-6 text-[#FFF]"
      >
      fjsanf
      </label>
      <div className="">
        <input
        //   id={id}
          name=""
          type="text"
          placeholder="Type you name "
          className="block w-full sm:text-[16px] text-[12px] p-2 border-0 py-3 rounded-[10px] shadow-sm placeholder:text-[#B8ACB5] focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
        />
      </div>
    </div>
        <button onClick={onClose} className="mt-4 bg-blue-500 text-white rounded px-4 py-2">
          Close
        </button>
      </div>
    </div>
  );
};

export default InvitePopup;
