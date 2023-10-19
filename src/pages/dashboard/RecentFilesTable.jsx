import { ReactComponent as FileIcon } from "../../assets/icons/Dashbord/file.svg";
import { ReactComponent as PDFIcon } from "../../assets/icons/Dashbord/pdf.svg";
import { ReactComponent as ExcellIcon } from "../../assets/icons/Dashbord/excell.svg";
import { ReactComponent as BellIcon } from "../../assets/icons/Dashbord/bell.svg";
import { ReactComponent as ProfileIcon } from "../../assets/icons/Dashbord/profile.svg";
import { ReactComponent as DownIcon } from "../../assets/icons/down.svg";
import ProgressBar from "../../component/ProgressBar/ProgressBar";
import IconBg from "../../component/Icon/IconBg";
import RecentTableItem from "../../component/TableItem/RecentTableItem";

export default function RecentFilesTable({}) {
  return (
    <div className="p-[15px] bg-paste_c-100 w-fit sm:w-full ">
      <div>
        <h4 className="hidden md:block">Recent Files</h4>
        <div className="md:hidden flex gap-3 items-center font-normal">
          Recent
          <DownIcon className="" />
        </div>
      </div>
      <div className="min-w-full text-left text-sm font-light">
        <table className="table-auto min-w-full">
          <thead className="border-b border-black/5 font-medium hidden md:table-header-group">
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
              <RecentTableItem
                Icon={FileIcon}
                bgType="red"
                name="Documents"
                date={"23-02-2021"}
                version={"4 versions"}
                progress={"100%"}
                time="11:00am"
              />
            </tr>
            <tr className="text-sm">
              <RecentTableItem
                Icon={PDFIcon}
                name="PDF Document"
                date={"23-02-2021"}
                version={"4 versions"}
                progress={"60%"}
                time="11:00am"
              />
            </tr>
            <tr className="text-sm">
              <RecentTableItem
                Icon={ExcellIcon}
                bgType="green"
                name="Excel File"
                date={"23-02-2021"}
                version={"4 versions"}
                progress={"20%"}
                time="11:00am"
              />
            </tr>
            <tr className="text-sm">
              <RecentTableItem
                Icon={FileIcon}
                bgType="red"
                name="Documents"
                date={"23-02-2021"}
                version={"4 versions"}
                progress={"100%"}
                time="11:00am"
              />
            </tr>
            <tr className="text-sm">
              <RecentTableItem
                Icon={PDFIcon}
                name="PDF Document"
                date={"23-02-2021"}
                version={"4 versions"}
                progress={"60%"}
                time="11:00am"
              />
            </tr>
            <tr className="text-sm">
              <RecentTableItem
                Icon={ExcellIcon}
                bgType="green"
                name="Excel File"
                date={"23-02-2021"}
                version={"4 versions"}
                progress={"20%"}
                time="11:00am"
              />
            </tr>

            <tr className="text-sm">
              <RecentTableItem
                Icon={PDFIcon}
                name="PDF Document"
                date={"23-02-2021"}
                version={"4 versions"}
                progress={"60%"}
                time="11:00am"
              />
            </tr>
            <tr className="text-sm">
              <RecentTableItem
                Icon={ExcellIcon}
                bgType="green"
                name="Excel File"
                date={"23-02-2021"}
                version={"4 versions"}
                progress={"20%"}
                time="11:00am"
              />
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
  );
}
