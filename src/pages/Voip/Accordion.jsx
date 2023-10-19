import React, { useState } from "react";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

const Accordion = ({ title, contentTitle, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };
  const toggleAccordion1 = () => {
    setIsOpen1(!isOpen1);
  };
  const toggleAccordion2 = () => {
    setIsOpen2(!isOpen2);
  };
  const toggleAccordion3 = () => {
    setIsOpen3(!isOpen3);
  };
  const toggleAccordion4 = () => {
    setIsOpen4(!isOpen4);
  };
  return (
    <>
      <div className="border rounded-md shadow-xl">
        <div
          className="flex items-center justify-between px-4 py-4 bg-[#fff] cursor-pointer"
          onClick={toggleAccordion}
        >
          <h3 className="sm:text-[18px] text-[15px] font-medium ">
            Business Features - Increase personal and team efficiency
          </h3>
          <span
            className={`transform ${
              isOpen ? <AiOutlinePlus /> : ""
            } transition-transform`}
          >
            {isOpen ? <AiOutlineMinus /> : <AiOutlinePlus />}
          </span>
        </div>
        {isOpen && (
          <>
            <div className="px-4 py-2 border-t">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Anonymous Call Rejection{" "}
              </span>
              – Reject calls from anonymous parties. The user’s phone does not
              ring and there is no indication Anonymous Call Rejection – Reject
              calls from anonymous parties. The user’s phone does not ring and
              there is no indication of the attempted call. Callers are notified
              that the called party is not accepting calls from restricted
              callers.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Busy Lamp Field{" "}
              </span>
              – Plays the role of an attendant console on the phone of a user
              monitoring several lines on their phone. Typical application is
              for a receptionist.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Call Notify{" "}
              </span>
              – When enabled, a user can define criteria for certain incoming
              calls to trigger an email notification to a user-specified
              address.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                {" "}
                Call Park
              </span>
              – Hold a call and retrieve it from another station within a group.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Call Pick Up{" "}
              </span>
              – Enables a defined user to answer any ringing line within their
              pick-up group.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Call Return
              </span>
              – Call the last party that called you.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Call Transfer
              </span>
              – Transfer a call to a specific destination. The transfer can be
              blind, with third-party consultation or with three-way
              consultation.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Call Waiting
              </span>
              – Answer a call while already engaged in another call.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Calling Line ID/Blocking{" "}
              </span>
              – Outgoing number and name can be revealed or blocked by the user.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Calling Party Category
              </span>
              – Associate and identify a category with a calling party number,
              for example, Payphone, Hotel, or Hospital.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Consultation Hold
              </span>
              – Put a caller on hold, call a third party, hang up, and resume
              the conversation with the caller.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                {" "}
                Customer Originated Trace
              </span>
              – Trace the last incoming call received by dialing a feature
              access code after the call or mid-call.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Directed Call Pick-up with Barge-In
              </span>
              – Answer (with permission) or barge-in on a call directed to
              another phone in the user’s group.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Do Not Disturb{" "}
              </span>
              – Set status to unavailable; all incoming calls are treated as if
              the user is busy.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Extension Dialing
              </span>
              – Call co-workers within the company, regardless of location,
              using only a 2- to 6-digit extension.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Fax Messaging
              </span>
              – Incoming Fax messages use the employee number and are filed
              alongside voicemail.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Hoteling
              </span>
              – A user can associate their service profile with devices other
              than their own.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Line Status Monitoring
              </span>
              – Enables a user—for example, a receptionist—to monitor a set of
              users within a business group by graphically displaying each
              user’s status (busy, idle, do not disturb) and detailed call
              information. Part of Receptionist Seat.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Message Call Back
              </span>
              – Respond to voice messages and faxes by calling the caller/sender
              directly from the system, removing the inconvenience of searching
              for and dialing numbers.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Message Waiting Indicator
              </span>
              – A stutter tone and a visual indicator signal the receipt of a
              new voicemail message or fax.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Priority Alert
              </span>
              – Define criteria to have certain incoming calls trigger
              distinctive alerting.
            </div>{" "}
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Push to Talk
              </span>
              – Point-to-point intercom functionality between two phones in the
              same group.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Secure Voice
              </span>
              – Customer has the option to deploy voice devices with SRTP and
              SIPS to provide encryption for voice traffic.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Selective Call Acceptance
              </span>
              – Accept only calls that meet user configurable criteria based on
              time of day, calling number, etc.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Selective Call Rejection{" "}
              </span>
              – Block calls that meet user configurable criteria based on time
              of day, calling number, etc.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Speed Dial 100
              </span>
              – Associate codes to frequently-dialed or hard-to-remember long
              strings of digits. Users can then use these codes instead of the
              full numbers to place calls.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Voice Messaging{" "}
              </span>
              – Customize personal greetings. Users can listen to, forward,
              delete, and save each received voice message. During playback,
              users can fast forward, skip, rewind, or pause messages. .
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                “0” Out Voicemail Option
              </span>{" "}
              – Enables callers to exit voicemail by pressing “0”, and be
              redirected to an operator or other specified phone number.
            </div>
          </>
        )}
      </div>

      {/* // next section  */}

      <div className="border rounded-md shadow-xl">
        <div
          className="flex items-center justify-between px-4 py-4 bg-[#fff] cursor-pointer"
          onClick={toggleAccordion1}
        >
          <h3 className="sm:text-[18px] text-[15px] font-medium ">
            Mobility Features - Take your business phone anywhere
          </h3>
          <span
            className={`transform ${
              isOpen1 ? <AiOutlinePlus /> : ""
            } transition-transform`}
          >
            {isOpen1 ? <AiOutlineMinus /> : <AiOutlinePlus />}
          </span>
        </div>
        {isOpen1 && (
          <>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Advanced Call Forwarding{" "}
              </span>{" "}
              – Define your own call forwarding rules. You can forward all of
              your calls to another destination, or just forward calls when your
              line’s busy, or when you don’t answer. Or, you can define criteria
              for certain incoming calls to be redirected to specified
              destinations.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Find Me/Follow Me{" "}
              </span>{" "}
              – A combination of Simultaneous and Sequential Ring, it allows
              users to define how incoming calls are routed or forwarded to
              indivudals or groups of inbound callers, ensuring that you receive
              important calls whether you’re at your desk, on the road, or
              anywhere else.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                {" "}
                Sequential Ring{" "}
              </span>{" "}
              – Avoid missed calls by having up to five phone numbers ring in a
              specified sequence when incoming calls meet specific criteria.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Simultaneous Ring{" "}
              </span>{" "}
              – Handle incoming calls more efficiently. Incoming calls ring up
              to ten phone numbers or extensions at the same time.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Teleworker Solution{" "}
              </span>{" "}
              - Enables a remote location to use an IP phone without the aid of
              a dedicated voice gateway. One phone per remote location.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Voice Manager (Mobile & Desktop)
              </span>{" "}
              – A simple-to-use Web application allows users to make and receive
              phone calls, change routing, and turn features on or off as
              needed, with a single click. You can access on your smartphone or
              PC.
            </div>
          </>
        )}
      </div>

      {/* // next section  */}

      <div className="border rounded-md shadow-xl">
        <div
          className="flex items-center justify-between px-4 py-4 bg-[#fff] cursor-pointer"
          onClick={toggleAccordion2}
        >
          <h3 className="sm:text-[18px] text-[15px] font-medium ">
            Collaboration Features - Unite and conquer
          </h3>
          <span
            className={`transform ${
              isOpen2 ? <AiOutlinePlus /> : ""
            } transition-transform`}
          >
            {isOpen2 ? <AiOutlineMinus /> : <AiOutlinePlus />}
          </span>
        </div>
        {isOpen2 && (
          <>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Audio Conferencing
              </span>{" "}
              – Host audio conferences using simple, intuitive desktop and
              mobile clients. Each user gets a conference code and leader PIN
              number for on-demand audio conferencing 24 hours a day, 7 days a
              week.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                N-Way Calling
              </span>{" "}
              – Add up to 10 participants to an active call.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Visual Voicemail
              </span>{" "}
              – View, play and read your voicemail and fax messages directly to
              your inbox. Combines Voicemail to Email which allows you to
              receive voicemails and faxes as email attachments and Voicemail
              Transcription which sends your voicemails transcribed as emails to
              your inbox. Faxes are included as PDF attachments.
            </div>
          </>
        )}
      </div>

      {/* // next section  */}

      <div className="border rounded-md shadow-xl">
        <div
          className="flex items-center justify-between px-4 py-4 bg-[#fff] cursor-pointer"
          onClick={toggleAccordion3}
        >
          <h3 className="sm:text-[18px] text-[15px] font-medium ">
            System & Admin Features - Far simpler than traditional phone systems
          </h3>
          <span
            className={`transform ${
              isOpen3 ? <AiOutlinePlus /> : ""
            } transition-transform`}
          >
            {isOpen3 ? <AiOutlineMinus /> : <AiOutlinePlus />}
          </span>
        </div>
        {isOpen3 && (
          <>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                {" "}
                Management Portal
              </span>{" "}
              – Administrators have control of all users across all office
              locations. No need to tie up your IT department or keep telephony
              specialists on staff. Administrators can chat with support; manage
              support tickets; port phone numbers from your previous provider;
              order new services and phones; access calling records; and pay
              your bill.
            </div>{" "}
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Account Codes{" "}
              </span>
              –
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]"> </span>–
              Assign certain calls to specified accounts for tracking purposes.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Receptionist{" "}
              </span>{" "}
              – Give callers a personal, human touch every time they call.
              Enables a telephone attendant or receptionist to monitor phone
              status for selected employee phones and efficiently manage
              incoming calls.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Company Directory
              </span>
              – List of company contacts directory (available on Polycom
              phones).
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                E911 Service
              </span>
              –
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]"> </span> –
              Local emergency operator assistance.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Music/Message on Hold{" "}
              </span>
              – Play music or a recorded message when the call is on hold or
              parked.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Shared Call Appearance
              </span>
              – Allows users to configure a second device for making and
              receiving calls with their account when they are away from their
              desks.
            </div>
          </>
        )}
      </div>

      {/* // next section  */}

      <div className="border rounded-md shadow-xl">
        <div
          className="flex items-center justify-between px-4 py-4 bg-[#fff] cursor-pointer"
          onClick={toggleAccordion4}
        >
          <h3 className="sm:text-[18px] text-[15px] font-medium ">
            Add-On Features - Optional value-added features to enhance your
            Business VoIP service
          </h3>
          <span
            className={`transform ${
              isOpen4 ? <AiOutlinePlus /> : ""
            } transition-transform`}
          >
            {isOpen4 ? <AiOutlineMinus /> : <AiOutlinePlus />}
          </span>
        </div>
        {isOpen4 && (
          <>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Additonal Voice Mailboxes{" "}
              </span>
              – This independent voicemail package with a dedicated phone number
              can be used by one or many employees to check and receive
              voicemail messages in the office or on the road. The same mailbox
              also supports Fax messages for no additional charge.
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Auto Attendant/Enhanced Auto Attendant
              </span>
              – Automated receptionist that provides a personalized message to
              callers with options for connecting to the operator, dialing by
              name or extensions, or connecting up to six configurable
              extensions. Additionally, Auto Attendant may be configured to
              provide separate business and after-hours greetings. Enhanced Auto
              Attendant provides all the features of Auto Attendant, plus a
              holiday routing option and the ability to transfer to submenus.
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Call Center
              </span>
              – A complete, feature-rich Call Center Solution that offers
              automated, intelligent call distribution. It’s ideal wherever you
              need to manage heavy call volume including sales, customer
              support, and IT support.
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Call Recording
              </span>
              – Record all inbound and outbound calls for one or more employees.
              The call recording feature improves call center management,
              customer service and training, while also helping businesses meet
              compliance regulations and reduce potential liabilities.
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Forwarding Numbers{" "}
              </span>
              – Use as a basic dedicated forwarding service or as a market
              expansion line so that your business can enjoy a local appearance
              anywhere in the country.
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Growth Reserved Numbers
              </span>
              – Prepare for growth by setting aside local numbers for new
              employees or hunt groups.
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Hunt Groups
              </span>
              – Automatically distribute incoming calls to two or more
              extensions. Extensions may be dialed simultaneously or
              sequentially, and include options for simultaneous ringing and
              weighted distribution.
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Toll-Free Numbers
              </span>
              –
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]"> </span>–
              Make it even easier for customers to contact you. Set incoming
              calls to ring to your auto-attendant, hunt group, call center, or
              any other extension you feel would benefit your business and your
              customers.
            </div>

            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Unified Communications
              </span>
              – Transforms any of your devices into your business phone, with
              the added convenience of real-time collaboration and conferencing
              tools. Improve productivity and mobility with features like video
              calling, SMS texting, instant messaging, presence, and online
              conferencing (including desktop sharing and guest access via web
              browser), integrated into a single application.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Microsoft Teams Integration
              </span>
              – Enjoy the convenience of phone calling from Teams for Business
              using your VoIP service.
            </div>
            <div className="px-4 py-2 ">
              <span className="font-[600] md:text-[16px] text-[15px]">
                Vanity Telephone Numbers{" "}
              </span>{" "}
              – Gain mindshare with your customers with an easy to remember
              number like 1-800-FLOWERS.
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Accordion;
