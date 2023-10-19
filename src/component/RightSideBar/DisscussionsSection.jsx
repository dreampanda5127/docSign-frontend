import MessageCard from "../card/MessageCard";
import { ReactComponent as DropDownIcon } from "../../assets/icons/dropdownarrow.svg";

export default function DisscussionSection({}) {
  return (
    <div className="bg-bg_slate px-3 pt-3 pb-10 h-screen overflow-y-auto">
      <form action="" className=" mt-[14px]">
        <textarea
          className="w-full rounded-[5px] text-[10px] pt-4 px-2"
          rows="3"
          placeholder="What are your thoughts?"
        ></textarea>
        <button className="font-rubik rounded-[3.13px] font-medium text-[6.2px] text-white leading-[9px] bg-blue_c-400 py-1 px-3 float-right">
          Send
        </button>
      </form>
      <div className="mt-[28px]">
        <h2 className="mb-4 text-xs flex items-center uppercase gap-[10px]">
          Recent
          <DropDownIcon className="w-5 fill-black" />
        </h2>
        <div className="space-y-[10px]">
          <MessageCard
            name=" maxblagun"
            time={"2 weeks ago"}
            description={
              "Woah, your project looks awesome! How long have you been coding for? I’m still new."
            }
          />
          <div className="ml-[17px]">
            <div className="pl-[13px] border-l-2 border-[#73B7D3] pb-[10px]">
              <MessageCard
                name=" maxblagun"
                time={"2 weeks ago"}
                description={
                  "Woah, your project looks awesome! How long have you been coding for? I’m still new."
                }
              />
            </div>
            <div className=" pl-[13px] border-l-2 border-[#73B7D3] ">
              <MessageCard
                name=" maxblagun"
                time={"2 weeks ago"}
                description={
                  "Woah, your project looks awesome! How long have you been coding for? I’m still new."
                }
              />
            </div>
            {/* comment Input */}
            <div className="flex gap-2 mt-[8px] bg-white rounded-[3.13px] py-[9px] pl-[9px] pr-1">
              <div className="flex gap-1">
                <img
                  alt="profile-pic"
                  src="/images/profile/jhongreen.png"
                  className="w-3 h-3"
                />
                <textarea
                  className="w-[160px] rounded-[3.13px] border border-[#E9EBF0] pt-1 pl-3 text-[6.25px] font-rubik leading-[9px]"
                  placeholder="Add a comment..."
                  rows={3}
                />
              </div>
              <div>
                <button className="font-rubik rounded-[3.13px] font-medium text-[6.2px] text-white leading-[9px] bg-blue_c-400 py-1 px-3 float-right">
                  Send
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-5">
              <MessageCard
                name=" maxblagun"
                time={"2 weeks ago"}
                description={
                  "Woah, your project looks awesome! How long have you been coding for? I’m still new."
                }
              />
              <MessageCard
                name=" maxblagun"
                time={"2 weeks ago"}
                description={
                  "Woah, your project looks awesome! How long have you been coding for? I’m still new."
                }
              />
              <MessageCard
                name=" maxblagun"
                time={"2 weeks ago"}
                description={
                  "Woah, your project looks awesome! How long have you been coding for? I’m still new."
                }
              />
              <MessageCard
                name=" maxblagun"
                time={"2 weeks ago"}
                description={
                  "Woah, your project looks awesome! How long have you been coding for? I’m still new."
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
