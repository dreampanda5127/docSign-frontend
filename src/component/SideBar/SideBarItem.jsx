export default function SideBarItem({ title, Icon }) {
  return (
    <li className=" py-0">
      <a
        href={"#"}
        className="flex items-center p-2 text-[#FFF] rounded-lg group"
      >
        <Icon />

        <div className="flex flex-col ml-6 items-start justify-center">
          <span className="text-[24px]">{title}</span>
        </div>
      </a>
    </li>
  );
}
