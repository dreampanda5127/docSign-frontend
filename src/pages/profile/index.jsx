import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { ReactComponent as CameraIcon } from "../../assets/icons/camera.svg";
import { setPaths } from "../../actions/globalActions";
export default function Profile() {
  const dispatch = useDispatch();
  const paths = [
    { label: 'Home', link: '' },
    { label: 'Profile', link: 'profile' },
  ];
  useEffect(() => {
      dispatch(setPaths(paths))
  }, []);

  return (
    <section className="w-full ">
      {/* <SubSidebar items={["All Documents", "My Profile"]} /> */}
      <section className=" pt-[40px] px-5 sm:pl-[50px] sm:pr-[80px] h-full">
        <h1 className="font-medium text-2xl pb-2 border-b-4 border-b-paste_c-500">
          Personal Information
        </h1>
        <div className="relative">
          <img
            src="/images/profile/profile_pic.png"
            className="mt-5 mb-[38px]"
            alt="profile_pic"
          />
          <CameraIcon className="absolute w-[28px] h-[28px] bottom-1 left-[6.3rem]" />
        </div>

        <table className="table-auto text-xl leading-[22px] w-full ">
          <tbody>
            <tr className="">
              <td className="pb-[30px]">Name</td>
              <td className="text-gray_c-500 pr-[5rem] pb-[30px]">
                Joseph Morgan
              </td>
              <td className="cursor-pointer text-paste_c-600  text-end pb-[30px]">
                Edit
              </td>
            </tr>
            <tr className="">
              <td className="pb-[30px]">Email Address</td>
              <td className="text-gray_c-500  pb-[30px] ">xyz@email.com</td>
              <td className="cursor-pointer text-paste_c-600 text-end pb-[30px]">
                Edit
              </td>
            </tr>
            <tr className="">
              <td className="pb-[30px]">Password</td>
              <td className="text-gray_c-500  pb-[30px]">**************</td>
              <td className="cursor-pointer text-paste_c-600 text-end pb-[30px]">
                Edit
              </td>
            </tr>
            <tr className="">
              <td className="pb-[30px]">Contact Number</td>
              <td className="text-gray_c-500  pb-[30px] ">123 - 4567 8910</td>
              <td className="cursor-pointer text-paste_c-600 text-end pb-[30px]">
                Edit
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </section>
  );
}
