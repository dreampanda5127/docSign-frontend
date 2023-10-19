import React from "react";

import SubSidebar from "../../admin/SubSidebar";

import PrimaryFileTable from "../../admin/Table/PrimaryFileTable";

import { ButtonPrimary } from "../../component/Button/Button";
import RightSIdeBar from "../../component/RightSideBar/RightSideBar";

const FileDetails = () => {
  return (
    <>
      <div className=" w-full ">
        <SubSidebar
          items={["All Documents", "My Files", "Downloads", "Document 1"]}
        />
        <div className="h-full flex w-full">
          {/* <Table />s */}

          <PrimaryFileTable />

          {/* RightSidebar */}
          <RightSIdeBar />
        </div>
      </div>
    </>
  );
};

export default FileDetails;
