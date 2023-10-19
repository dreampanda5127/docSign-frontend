import React, { useState } from "react";
import pdf from "../../assets/icons/pdf.svg";
import doc from "../../assets/icons/doc.svg";
import plus from "../../assets/icons/plus.svg";
import edit from "../../assets/icons/edit.svg";
import arrowdown2 from "../../assets/icons/arrowdown2.svg";
import { ButtonPrimary } from "../../component/Button/Button";
import { FaComment } from "react-icons/fa";

const data = [
  {
    type: "doc",
    name: "Document 1",
    date: "21-02-2021",
    time: "11:00 am",
    versions: "4 Versions",
  },

  {
    type: "doc",
    name: "Document 1",
    date: "21-02-2021",
    time: "11:00 am",
    versions: "4 Versions",
  },

  {
    type: "doc",
    name: "Document 1",
    date: "21-02-2021",
    time: "11:00 am",
    versions: "4 Versions",
  },

  {
    type: "doc",
    name: "Document 1",
    date: "21-02-2021",
    time: "11:00 am",
    versions: "4 Versions",
  },

  // ... (rest of your data)
];

const Table2 = () => {
  const [isPopupOpen, setPopupOpen] = useState(false);

  const openPopup = () => {
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
  };

  return (
    <div className="w-full">
      <div className="px-10 overflow-clip">
        <div className="overflow-auto">
          <table className="w-full">
            <tbody className="bg-white">
              <tr className="hover:bg-gray-100 dark:hover-bg-gray-700">
                <td className="p-4 w-4">
                  <div className="flex items-center">
                    <input
                      id="checkbox-table-1"
                      type="checkbox"
                      className="w-4 h-4 rounded-full text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    />
                    <label htmlFor="checkbox-table-1" className="sr-only">
                      checkbox
                    </label>
                  </div>
                </td>
                <td className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                  File Name
                </td>
                <td className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                  Date
                </td>
                <td className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                  Time
                </td>
                <td className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                  Versions
                </td>
              </tr>
            </tbody>

            {data.map((item, index) => (
              <tbody key={index} className="bg-white">
                <tr className="hover:bg-gray-100">
                  <td className="p-4 w-4">
                    <div className="flex items-center">
                      <input
                        id={`checkbox-table-${index}`}
                        type="checkbox"
                        className="w-4 h-4 rounded-full text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2 " // Add 'rounded-full' class here
                      />
                      <label
                        htmlFor={`checkbox-table-${index}`}
                        className="sr-only"
                      >
                        checkbox
                      </label>
                    </div>
                  </td>
                  <td className="py-4 flex gap-4 px-6 text-black text-lg font-normal">
                    <div
                      style={{
                        backgroundColor:
                          item.type === "pdf" ? "#01A0CC" : "#F7CEA3",
                      }}
                      className="h-[30px] w-[30px] rounded-lg"
                    >
                      <div className="flex justify-center items-center">
                        <img
                          src={item.type === "pdf" ? pdf : doc}
                          alt={item.type}
                          className="mt-2"
                        />
                      </div>
                    </div>
                    {item.name}
                  </td>
                  <td className="py-4 px-6 text-zinc-500 text-base font-normal">
                    {item.date}
                  </td>
                  <td className="py-4 px-6 text-zinc-500 text-base font-normal">
                    {item.time}
                  </td>
                  <td className="py-4 px-6 text-zinc-500 text-base font-normal">
                    {item.versions}
                  </td>
                  <td className="py-4 px-6 text-sm font-medium whitespace-nowrap">
                    <button
                      className="w-[86px] h-6 bg-[#01A0CC] rounded-[5px] text-white text-xs font-normal"
                      onClick={openPopup}
                    >
                      Version 3
                    </button>
                  </td>

                  <td className="py-4 px-6 text-sm font-medium whitespace-nowrap">
                    <button
                      className="w-[58px] h-6 bg-gradient-to-r from-cyan-700 to-sky-300 rounded-[5px] text-white"
                      onClick={openPopup}
                    >
                      <div className="flex items-center justify-center gap-2">
                        {" "}
                        <FaComment />
                        <div>47</div>
                      </div>
                    </button>
                  </td>

                  <td className="py-4 px-6 text-sm font-medium whitespace-nowrap">
                    <button
                      className="w-[67px] h-6 bg-gradient-to-r from-cyan-700 to-sky-300 rounded-[5px] text-white"
                      onClick={openPopup}
                    >
                      <div className="flex items-center justify-center gap-2">
                        {" "}
                        <img src={edit} alt="" />
                        <div>Editor</div>
                      </div>
                    </button>
                  </td>

                  <td className="py-4 px-6 text-sm font-medium whitespace-nowrap">
                    <div className="" data-te-select-custom-content-ref>
                      <div className="inline-block relative">
                        <select className="block text-white appearance-none w-[120px]  px-8 h-6 bg-gradient-to-r from-cyan-700 to-sky-300 rounded-[5px]">
                          <option className="text-black" value="1">
                            Select
                          </option>
                          <option
                            className="text-black rounded-[5px] border border-blue-400"
                            value="2"
                          >
                            Picture
                          </option>
                          <option
                            className="text-black rounded-[5px] border border-blue-400"
                            value="3"
                          >
                            Signature
                          </option>
                        </select>
                        <div className="pointer-events-none  absolute inset-y-0 right-4 flex items-center px-2 text-gray-700">
                          <img
                            src={arrowdown2}
                            alt="Custom Icon"
                            className="w-2 h-6"
                          />{" "}
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            ))}
          </table>
        </div>
      </div>
      {isPopupOpen && (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white py-10 w-[694px] relative p-4 rounded-lg">
            <button
              onClick={closePopup}
              className="absolute top-2 right-2 text-black font-bold cursor-pointer"
            >
              &#x2715; {/* Close (cross) symbol */}
            </button>
            {/* Add your popup content here */}
            <label className="block sm:text-[16px] text-[12px] font-medium leading-6 text-black">
              User Id
            </label>
            <div className="mb-4 mt-3">
              <input
                name=""
                type="text"
                placeholder="Enter email or user name"
                className="block w-full bg-[#F7EFF6] sm:text-[16px] text-[12px] pl-4 border-0 py-3 rounded-[10px] shadow-sm placeholder:text-[#B8ACB5] focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
            <ButtonPrimary text="invite" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Table2;
