import React, { useEffect, useState } from "react";
import { useDispatch } from 'react-redux';
import { ReactComponent as FileIcon } from "../../assets/icons/Dashbord/file.svg";
import { ReactComponent as PDFIcon } from "../../assets/icons/Dashbord/pdf.svg";
import { ReactComponent as ExcellIcon } from "../../assets/icons/Dashbord/excell.svg";
import { ReactComponent as BellIcon } from "../../assets/icons/Dashbord/bell.svg";
import { ReactComponent as ProfileIcon } from "../../assets/icons/Dashbord/profile.svg";
import { ReactComponent as DownIcon } from "../../assets/icons/down.svg";
import DashbordCard from "../../component/card/DashbordCard";
import ProgressBar from "../../component/ProgressBar/ProgressBar";
import IconBg from "../../component/Icon/IconBg";
import { Dashbord_Content } from "./DashbordContent";
import { ButtonPrimary, ButtonSecondry } from "../../component/Button/Button";
import { setPaths } from "../../actions/globalActions";

export default function Dashbord() {
  const dispatch = useDispatch();
  const [isPopupOpen, setPopupOpen] = useState(false);

  const openPopup = () => {
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
  };

  useEffect(() => {
    dispatch(setPaths([]));
  }, [])
  return (<div className="flex max-md:flex-col gap-8 max-sm:gap-4 py-4 h-full overflow-y-auto">
      <section className="flex-grow max-md:w-full px-8 max-sm:px-4">
        <div className="mb-6">
          <h1 className="text-[42px] leading-medium">Welcome Alice!</h1>
          <small className="text-base">Here is your dashbord</small>
        </div>
        <div className="flex max-sm:flex-col gap-3 mb-6">
          <div className="flex-grow rounded-md bg-blue-200 shadow-sm p-3">
            <div className="bg-blue_c-500 h-10 w-10 rounded-md flex justify-center items-center">
              <FileIcon/>
            </div>
            <div className="mt-3">
              <h2>Documents</h2>
              <div className="h-[2px] w-full rounded-sm bg-blue-400">
                <div className="h-full w-3/4 bg-blue-500"></div>
              </div>
              <div className="mt-3 flex justify-between">
                <span>1,328 files</span> 
                <span>13GB</span> 
              </div>
            </div>
          </div>
          <div className="flex-grow rounded-md bg-blue-200 shadow-sm p-3">
            <div className="bg-blue_c-500 h-10 w-10 rounded-md flex justify-center items-center">
              <BellIcon/>
            </div>
            <div className="mt-3">
              <h2>Documents</h2>
              <div className="mt-3 flex justify-between">
                <span>34 invites</span> 
              </div>
            </div>
          </div>
          <div className="flex-grow rounded-md bg-blue-200 shadow-sm p-3">
            <div className="bg-blue_c-500 h-10 w-10 rounded-md flex justify-center items-center">
              <FileIcon/>
            </div>
            <div className="mt-3">
              <h2>Total Friends</h2>
              <div className="mt-3 flex justify-between">
                <span>51 Friends</span> 
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 bg-paste_c-100 max-w-[660px]">
          <h4>Recent Files</h4>
          <div className="min-w-full text-left text-sm font-light overflow-x-auto">
            <table className="table-auto min-w-full whitespace-nowrap">
              <thead className="border-b border-black/5 font-medium ">
                <tr>
                  <th className="px-6 py-4  ">
                    <div className="flex gap-3 items-center font-normal">
                      File Name
                      <DownIcon className="" />
                    </div>
                  </th>
                  <th className="px-6 py-4  ">
                    <div className="flex gap-3 items-center font-normal">
                      Date
                      <DownIcon className="" />
                    </div>
                  </th>
                  <th className="px-6 py-4 ">
                    <div className="flex gap-3 items-center font-normal">
                      Versions
                      <DownIcon className="" />
                    </div>
                  </th>
                  <th className="px-6 py-4  ">
                    <div className="flex gap-3 items-center font-normal">
                      Status
                      <DownIcon className="" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-sm">
                  <td className="whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
                    <div className="h-[30px] w-[30px] bg-red_c-500 rounded-[5px] relative">
                      <FileIcon className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                    </div>
                    Documents
                  </td>
                  <td className="whitespace-nowrap  py-4">23-02-2021</td>
                  <td className="whitespace-nowrap  py-4">4 Versions</td>
                  <td className="whitespace-nowrap s py-4 flex gap-5 items-center">
                    <ProgressBar progressClass={"w-[100%]"} />
                    100%
                  </td>
                </tr>
                <tr className="text-sm">
                  <td className="whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
                    <IconBg Icon={PDFIcon} type={"blue"} />
                    PDF Document
                  </td>
                  <td className="whitespace-nowrap  py-4">23-02-2021</td>
                  <td className="whitespace-nowrap  py-4">4 Versions</td>
                  <td className="whitespace-nowrap s py-4 flex gap-5 items-center">
                    <ProgressBar progressClass={"w-[60%]"} />
                    60%
                  </td>
                </tr>
                <tr className="text-sm">
                  <td className="whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
                    <IconBg Icon={ExcellIcon} type={"green"} />
                    Excel File
                  </td>
                  <td className="whitespace-nowrap  py-4">23-02-2021</td>
                  <td className="whitespace-nowrap  py-4">4 Versions</td>
                  <td className="whitespace-nowrap s py-4 flex gap-5 items-center">
                    <ProgressBar progressClass={"w-[20%]"} />
                    20%
                  </td>
                </tr>
                <tr className="text-sm">
                  <td className="whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
                    <div className="h-[30px] w-[30px] bg-red_c-500 rounded-[5px] relative">
                      <FileIcon className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
                    </div>
                    Documents
                  </td>
                  <td className="whitespace-nowrap  py-4">23-02-2021</td>
                  <td className="whitespace-nowrap  py-4">4 Versions</td>
                  <td className="whitespace-nowrap s py-4 flex gap-5 items-center">
                    <ProgressBar progressClass={"w-[100%]"} />
                    100%
                  </td>
                </tr>
                <tr className="text-sm">
                  <td className="whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
                    <IconBg Icon={PDFIcon} type={"blue"} />
                    PDF Document
                  </td>
                  <td className="whitespace-nowrap  py-4">23-02-2021</td>
                  <td className="whitespace-nowrap  py-4">4 Versions</td>
                  <td className="whitespace-nowrap s py-4 flex gap-5 items-center">
                    <ProgressBar progressClass={"w-[60%]"} />
                    60%
                  </td>
                </tr>
                <tr className="text-sm">
                  <td className="whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
                    <IconBg Icon={ExcellIcon} type={"green"} />
                    Excel File
                  </td>
                  <td className="whitespace-nowrap  py-4">23-02-2021</td>
                  <td className="whitespace-nowrap  py-4">4 Versions</td>
                  <td className="whitespace-nowrap s py-4 flex gap-5 items-center">
                    <ProgressBar progressClass={"w-[20%]"} />
                    20%
                  </td>
                </tr>

                <tr className="text-sm">
                  <td className="whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
                    <IconBg Icon={PDFIcon} type={"blue"} />
                    PDF Document
                  </td>
                  <td className="whitespace-nowrap  py-4">23-02-2021</td>
                  <td className="whitespace-nowrap  py-4">4 Versions</td>
                  <td className="whitespace-nowrap s py-4 flex gap-5 items-center">
                    <ProgressBar progressClass={"w-[60%]"} />
                    60%
                  </td>
                </tr>
                <tr className="text-sm">
                  <td className="whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
                    <IconBg Icon={ExcellIcon} type={"green"} />
                    Excel File
                  </td>
                  <td className="whitespace-nowrap  py-4">23-02-2021</td>
                  <td className="whitespace-nowrap  py-4">4 Versions</td>
                  <td className="whitespace-nowrap s py-4 flex gap-5 items-center">
                    <ProgressBar progressClass={"w-[20%]"} />
                    20%
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="w-full flex justify-center items-center">
              <button className=" rounded-[5px] py-2 px-[18px] bg-primary text-white ">
                See more
              </button>
            </div>
          </div>
        </div>
      </section>
      <aside className="w-[340px] max-md:w-full bg-paste_c-60 px-8 max-md:px-4">
        <div className="">
          <h4 className="font-inter font-sm font-medium leading-5">
            Notification
          </h4>
          <div className="space-y-4 mt-[20px] font-inter text-sm leading-5">
            <div>
              <h6>You have a new invite from maxwell</h6>
              <small className="text-xs leading-[18px] text-[#282828]/40">
                Just Now
              </small>
            </div>
            <div>
              <h6>New user register</h6>
              <small className="text-xs leading-[18px] text-[#282828]/40">
                12 hours ago
              </small>
            </div>
            <div>
              <h6>You have a bug that needs to be fixed.</h6>
              <small className="text-xs leading-[18px] text-[#282828]/40">
                12 hours ago
              </small>
            </div>
            <div>
              <h6>You have a new invite from Michael</h6>
              <small className="text-xs leading-[18px] text-[#282828]/40">
                12 hours ago
              </small>
            </div>
          </div>
        </div>
        <div className="">
          <h4 className="mt-[30px] font-medium leading-[20px]">Friends</h4>
          {Dashbord_Content.friends.map((item, index) => (
            <div className="flex gap-5 mt-[22px]" key={index}>
              <img src={item.image} alt="avatar" />
              {item.name}
            </div>
          ))}
        </div>
      </aside>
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
            <label className="block sm:text-[18px] text-center text-[12px] font-medium leading-6 text-black">
              Alice Michael has send you an invite
            </label>
            <div className="mb-4 mt-3 space-y-[18px]">
              <ButtonSecondry text="Accept" />
              <ButtonPrimary text="Decline" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
