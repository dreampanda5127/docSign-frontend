import DashbordCard from "../../component/card/DashbordCard";

export default function DetailsCardList({
  FileIcon,
  openPopup,
  BellIcon,
  ProfileIcon,
}) {
  return (
    <div className="w-full mt-[40px] mb-[45px] flex flex-wrap justify-between gap-[14px] md:gap-y-[50px]  ">
      <DashbordCard
        varient={"file"}
        title={"Documents"}
        Icon={FileIcon}
        totalAmount={"1.3GB"}
        currentAmount={"1,328Files"}
      />
      <div onClick={openPopup}>
        <DashbordCard
          title={"Total Invites"}
          Icon={BellIcon}
          subTitle={"34 Invites"}
        />
      </div>
      <DashbordCard
        title={"Total Friends"}
        Icon={ProfileIcon}
        subTitle={"51 Friends"}
      />
    </div>
  );
}
