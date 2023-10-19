import React, { useState } from "react";

export default function Details(props) {
    const [tab, setTab] = useState('discussion');
    return <div className="h-full">
        <div className="flex items-center border-b border-cyan-500 gap-1">
            <button className={`px-3 py-2 text-sm rounded-t-lg shadow-sm hover:bg-cyan-200 ${tab == 'discussion' ? 'bg-cyan-300' : ''}`} onClick={() => setTab('discussion')}>Discussions</button>
            <button className={`px-3 py-2 text-sm rounded-t-lg shadow-sm hover:bg-cyan-200 ${tab == 'member' ? 'bg-cyan-300' : ''}`} onClick={() => setTab('member')}>Members</button>
        </div>
        <div className="pb-1 h-[calc(100%-30px)] overflow-y-auto">
            <div className="py-4">
                <input className="w-full rounded-3xl bg-gray-200 px-3 py-1 outline-none" placeholder="Search"/>
    
            {/* comments */}
            {
                tab == 'discussion' && 
                <div className="mt-4">
                    {
                        Array.from({ length: 50 }, (_, index) => index + 1).fill(1, 100).map((d, index) => 
                            <div className="mb-2 bg-white rounded-md shadow-md p-3 text-sm" key={index}>
                                <div className="flex justify-start items-center gap-3">
                                    <img src="/images/dashbord/andi.png" className="w-[25px] h-[25px] rounded-full"/>
                                    <span className="font-bold">Andi juda</span>
                                    <span className="font-thin">1 week ago</span>
                                </div>
                                <div className="mt-2 text-xm">
                                    @maxblagun If you’re still new, I’d recommend focusing on the fundamentals of HTML, CSS, and JS before considering React.
                                </div>
                            </div>
                        )
                    }
                </div>
            }

            {/* members */}

            {
                tab == 'member' && 
                <div className="mt-4">
                    {
                        Array.from({ length: 50 }, (_, index) => index + 1).fill(1, 100).map((d, index) => 
                            <div className="flex justify-start gap-3 mb-3 p-2 rounded-md hover:bg-gray-300 cursor-pointer" key={index}>
                                <img src="/images/dashbord/andi.png" className="w-[50px] h-[50px] rounded-full"/>
                                <div>
                                    <h4>Andi Juda</h4>
                                    <div>user info</div>
                                </div>
                            </div>
                        )
                    }
                </div>
            }
            </div>
        </div>
    </div>
}