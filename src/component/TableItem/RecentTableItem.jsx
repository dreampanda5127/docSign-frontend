import IconBg from "../Icon/IconBg";
import ProgressBar from "../ProgressBar/ProgressBar";

export default function RecentTableItem({
  name,
  Icon,
  bgType,
  date,
  version,
  progress,
  time,
}) {
  return (
    <>
      <td className="hidden md:flex whitespace-nowrap  py-4 font-medium  items-center gap-[15px]">
        <IconBg Icon={Icon} type={bgType} />
        {name}
      </td>
      <td className=" whitespace-nowrap hidden md:table-cell  py-4">{date}</td>
      <td className="whitespace-nowrap hidden md:table-cell   py-4">
        {version}
      </td>
      <td className="whitespace-nowrap hidden md:flex  py-4  gap-5 items-center">
        <ProgressBar progressClass={`w-[${progress}]`} />
        {progress}
      </td>
      <RecentTableItemSm
        name={name}
        Icon={Icon}
        time={time}
        date={date}
        version={version}
        progress={progress}
        bgType={bgType}
      />
    </>
  );
}

export function RecentTableItemSm({
  Icon,
  name,
  time,
  date,
  progress,
  version,
  bgType,
}) {
  return (
    <td className="md:hidden whitespace-nowrap  py-4 font-medium flex items-center gap-[15px]">
      <IconBg Icon={Icon} type={bgType} />
      <div className="flex flex-col ">
        <span className="text-base">{name}</span>
        <div className="flex gap-1 text-gray_text">
          <span>{date} </span>|<span>{time} </span> | <span>{version}</span> |{" "}
          <div className="flex gap-2  items-center w-[6rem] ">
            <ProgressBar progressClass={`w-[${progress}]`} />
            {progress}
          </div>
        </div>
      </div>
    </td>
  );
}
