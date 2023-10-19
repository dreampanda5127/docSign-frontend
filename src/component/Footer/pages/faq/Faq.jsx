import { Disclosure } from "@headlessui/react";
import { ChevronUpIcon } from "@heroicons/react/20/solid";
import { HeadingHero } from "../../component/heading/Heading";

export default function Faq() {
  return (
    <>
      {/* fshd hero  */}
      <div
        className="bg-cover bg-center h-64 flex justify-center items-center"
        style={{
          backgroundImage: "url('/images/backgrounds/fshdbg.svg')",
        }}
      >
        <HeadingHero text="Faq" />
      </div>
      <div className=" px-4 pt-16 mb-24">
        <div className="mx-auto secion-padding2 w-full rounded-2xl bg-white p-2">
          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button
                  className={`flex items-center w-full justify-between rounded-lg p-4 text-left text-sm font-medium mb-4 ${
                    open ? "bg-white text-black" : "bg-[#F5F5F5] text-gray-700"
                  } hover:bg-purple-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500 focus-visible:ring-opacity-75`}
                >
                  <span className="text-[21px]">
                    How can I find out the latest advances towards a treatment
                    or cure?
                  </span>
                  <ChevronUpIcon
                    className={`${
                      open ? "rotate-180 transform bg-[#df4141] text-white" : "bg-[#E9E9E9] text-black"
                    } h-10 w-10  `}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 py-4 pt-4 text-sm text-[#3C3740] max-w-[1030px]">
                  There are a number of places where you can find up to date
                  information on research into FSHD. The Foundation now has a
                  blog where new evidence will be discussed and dissected. If
                  you would like to be kept informed about when new blog posts
                  go live email admin@fshdglobal.org to be added to the mailing
                  list.
                  <br />
                  <br />
                  <br />
                  FSH Society and Friends of FSH Research also have updates on
                  research. Treat-NMD is another excellent resource.
                  <br />
                  <br />
                  <br />
                  You may also want to search for research papers on pubmed .
                  Pubmed is the global repository of every scientific paper
                  published. If you come across a study that you would like
                  summarised or explained email admin@fshdglobal.org. We are
                  happy to create posts summarising new research and suggestions
                  are always welcome
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>

          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button
                  className={`flex items-center w-full justify-between rounded-lg p-4 text-left text-sm font-medium mb-4 ${
                    open ? "bg-white text-black" : "bg-[#F5F5F5] text-gray-700"
                  } hover:bg-purple-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500 focus-visible:ring-opacity-75`}
                >
                  <span className="text-[21px]">
                  Where can I go for practical help?
                  </span>
                  <ChevronUpIcon
                    className={`${
                      open ? "rotate-180 transform bg-[#df4141] text-white" : "bg-[#E9E9E9] text-black"
                    } h-10 w-10  `}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 py-4 pt-4 text-sm text-[#3C3740] max-w-[1030px]">
                  There are a number of places where you can find up to date
                  information on research into FSHD. The Foundation now has a
                  blog where new evidence will be discussed and dissected. If
                  you would like to be kept informed about when new blog posts
                  go live email admin@fshdglobal.org to be added to the mailing
                  list.
                  <br />
                  <br />
                  <br />
                  FSH Society and Friends of FSH Research also have updates on
                  research. Treat-NMD is another excellent resource.
                  <br />
                  <br />
                  <br />
                  You may also want to search for research papers on pubmed .
                  Pubmed is the global repository of every scientific paper
                  published. If you come across a study that you would like
                  summarised or explained email admin@fshdglobal.org. We are
                  happy to create posts summarising new research and suggestions
                  are always welcome
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>


          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button
                  className={`flex items-center w-full justify-between rounded-lg p-4 text-left text-sm font-medium mb-4 ${
                    open ? "bg-white text-black" : "bg-[#F5F5F5] text-gray-700"
                  } hover:bg-purple-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500 focus-visible:ring-opacity-75`}
                >
                  <span className="text-[21px]">
                  Will I need to use a wheelchair?
                  </span>
                  <ChevronUpIcon
                    className={`${
                      open ? "rotate-180 transform bg-[#df4141] text-white" : "bg-[#E9E9E9] text-black"
                    } h-10 w-10  `}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 py-4 pt-4 text-sm text-[#3C3740] max-w-[1030px]">
                  There are a number of places where you can find up to date
                  information on research into FSHD. The Foundation now has a
                  blog where new evidence will be discussed and dissected. If
                  you would like to be kept informed about when new blog posts
                  go live email admin@fshdglobal.org to be added to the mailing
                  list.
                  <br />
                  <br />
                  <br />
                  FSH Society and Friends of FSH Research also have updates on
                  research. Treat-NMD is another excellent resource.
                  <br />
                  <br />
                  <br />
                  You may also want to search for research papers on pubmed .
                  Pubmed is the global repository of every scientific paper
                  published. If you come across a study that you would like
                  summarised or explained email admin@fshdglobal.org. We are
                  happy to create posts summarising new research and suggestions
                  are always welcome
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>


          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button
                  className={`flex items-center w-full justify-between rounded-lg p-4 text-left text-sm font-medium mb-4 ${
                    open ? "bg-white text-black" : "bg-[#F5F5F5] text-gray-700"
                  } hover:bg-purple-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500 focus-visible:ring-opacity-75`}
                >
                  <span className="text-[21px]">
                  What muscles are affected?
                  </span>
                  <ChevronUpIcon
                    className={`${
                      open ? "rotate-180 transform bg-[#df4141] text-white" : "bg-[#E9E9E9] text-black"
                    } h-10 w-10  `}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 py-4 pt-4 text-sm text-[#3C3740] max-w-[1030px]">
                  There are a number of places where you can find up to date
                  information on research into FSHD. The Foundation now has a
                  blog where new evidence will be discussed and dissected. If
                  you would like to be kept informed about when new blog posts
                  go live email admin@fshdglobal.org to be added to the mailing
                  list.
                  <br />
                  <br />
                  <br />
                  FSH Society and Friends of FSH Research also have updates on
                  research. Treat-NMD is another excellent resource.
                  <br />
                  <br />
                  <br />
                  You may also want to search for research papers on pubmed .
                  Pubmed is the global repository of every scientific paper
                  published. If you come across a study that you would like
                  summarised or explained email admin@fshdglobal.org. We are
                  happy to create posts summarising new research and suggestions
                  are always welcome
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>


          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button
                  className={`flex items-center w-full justify-between rounded-lg p-4 text-left text-sm font-medium mb-4 ${
                    open ? "bg-white text-black" : "bg-[#F5F5F5] text-gray-700"
                  } hover:bg-purple-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500 focus-visible:ring-opacity-75`}
                >
                  <span className="text-[21px]">
                  What other health complications are usually associated with FSHD?
                  </span>
                  <ChevronUpIcon
                    className={`${
                      open ? "rotate-180 transform bg-[#df4141] text-white" : "bg-[#E9E9E9] text-black"
                    } h-10 w-10  `}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 py-4 pt-4 text-sm text-[#3C3740] max-w-[1030px]">
                  There are a number of places where you can find up to date
                  information on research into FSHD. The Foundation now has a
                  blog where new evidence will be discussed and dissected. If
                  you would like to be kept informed about when new blog posts
                  go live email admin@fshdglobal.org to be added to the mailing
                  list.
                  <br />
                  <br />
                  <br />
                  FSH Society and Friends of FSH Research also have updates on
                  research. Treat-NMD is another excellent resource.
                  <br />
                  <br />
                  <br />
                  You may also want to search for research papers on pubmed .
                  Pubmed is the global repository of every scientific paper
                  published. If you come across a study that you would like
                  summarised or explained email admin@fshdglobal.org. We are
                  happy to create posts summarising new research and suggestions
                  are always welcome
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>



          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button
                  className={`flex items-center w-full justify-between rounded-lg p-4 text-left text-sm font-medium mb-4 ${
                    open ? "bg-white text-black" : "bg-[#F5F5F5] text-gray-700"
                  } hover:bg-purple-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500 focus-visible:ring-opacity-75`}
                >
                  <span className="text-[21px]">
                  Does FSHD cause pain?
                  </span>
                  <ChevronUpIcon
                    className={`${
                      open ? "rotate-180 transform bg-[#df4141] text-white" : "bg-[#E9E9E9] text-black"
                    } h-10 w-10  `}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 py-4 pt-4 text-sm text-[#3C3740] max-w-[1030px]">
                  There are a number of places where you can find up to date
                  information on research into FSHD. The Foundation now has a
                  blog where new evidence will be discussed and dissected. If
                  you would like to be kept informed about when new blog posts
                  go live email admin@fshdglobal.org to be added to the mailing
                  list.
                  <br />
                  <br />
                  <br />
                  FSH Society and Friends of FSH Research also have updates on
                  research. Treat-NMD is another excellent resource.
                  <br />
                  <br />
                  <br />
                  You may also want to search for research papers on pubmed .
                  Pubmed is the global repository of every scientific paper
                  published. If you come across a study that you would like
                  summarised or explained email admin@fshdglobal.org. We are
                  happy to create posts summarising new research and suggestions
                  are always welcome
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>


          <Disclosure>
            {({ open }) => (
              <>
                <Disclosure.Button
                  className={`flex items-center w-full justify-between rounded-lg p-4 text-left text-sm font-medium mb-4 ${
                    open ? "bg-white text-black" : "bg-[#F5F5F5] text-gray-700"
                  } hover:bg-purple-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500 focus-visible:ring-opacity-75`}
                >
                  <span className="text-[21px]">
                  Can FSHD patients build back muscle they have lost through exercise and nutrition?
                  </span>
                  <ChevronUpIcon
                    className={`${
                      open ? "rotate-180 transform bg-[#df4141] text-white" : "bg-[#E9E9E9] text-black"
                    } h-10 w-10  `}
                  />
                </Disclosure.Button>
                <Disclosure.Panel className="px-4 py-4 pt-4 text-sm text-[#3C3740] max-w-[1030px]">
                  There are a number of places where you can find up to date
                  information on research into FSHD. The Foundation now has a
                  blog where new evidence will be discussed and dissected. If
                  you would like to be kept informed about when new blog posts
                  go live email admin@fshdglobal.org to be added to the mailing
                  list.
                  <br />
                  <br />
                  <br />
                  FSH Society and Friends of FSH Research also have updates on
                  research. Treat-NMD is another excellent resource.
                  <br />
                  <br />
                  <br />
                  You may also want to search for research papers on pubmed .
                  Pubmed is the global repository of every scientific paper
                  published. If you come across a study that you would like
                  summarised or explained email admin@fshdglobal.org. We are
                  happy to create posts summarising new research and suggestions
                  are always welcome
                </Disclosure.Panel>
              </>
            )}
          </Disclosure>



        </div>
      </div>
    </>
  );
}
