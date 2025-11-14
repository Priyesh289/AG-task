import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
    return (
        <div>
            <section className="container mx-auto px-6 py-20 flex flex-col flex-wrap md:flex-row items-center">

                {/* LEFT TEXT CONTENT */}
                <div className="flex-1">
                    <h1 className="text-[#FFFFFF] text-2xl sm:text-5xl md:text-3xl lg:text-4xl font-bold leading-tight">
                        Guiding Connections,<br /> Empowering Growth.
                    </h1>

                    <p className="mt-5 text-sm lg:text-lg text-[#D1D5DB] max-w-lg">
                        Finding Balance is a dynamic social platform that bridges the gap between users and experts coaches. Whether you're seeking personal growth or professional guidance.
                    </p>

                    <button className=" flex justify-between gap-2 mt-8 px-4 sm:px-6 py-3 rounded-full bg-[#E58934] hover:bg-orange-600">
                        <img className='w-5 lg:w-6' src={assets.hugeicons_mentor} alt="" />
                        Find Coaches
                    </button>
                </div>

                {/* RIGHT IMAGE SECTION */}
                <div className="flex-1 flex flex-col items-center justify-center mt-12 md:mt-0 md:ml-12 relative overflow-visible">
                    <img
                        src={assets.woman_selfie}
                        className="w-[220px]  lg:w-[224px] rounded-xl shadow-xl"
                    />

                    {/* bottom selfie */}
                    <img
                        src={assets.man_selfie}
                        className="w-[220px]  lg:w-[224px] rounded-xl shadow-xl mt-2 relative z-20"
                        alt="man"
                    />

                    {/* Floating bubbles */}
                    <img src={assets.new_notification} className="absolute -top-2 -left-16 md:left-10 w-[120px] lg:w-[144px]" />
                    <img src={assets.user_message} className="absolute top-28 -left-16 md:-left-1 w-[180px] lg:w-[210px]" />
                    <img src={assets.message_notification} className="absolute -right-16 md:-right-1 top-14 w-[146px] lg:w-[176px]" />


                    <img
                        src={assets.woman_selfie_one}
                        className="absolute bottom-6 -left-[60px] md:left-[60px] w-[90px] md:w-[120px] z-0 pointer-events-none select-none"
                        alt="bubble-left"
                        aria-hidden="true"
                    />

                    {/* right bubble: half outside on right */}
                    <img
                        src={assets.woman_selfie_three}
                        className="absolute bottom-6 -right-[60px] md:right-[60px] w-[90px] md:w-[120px] z-0 pointer-events-none select-none"
                        alt="bubble-right"
                        aria-hidden="true"
                    />
                </div>


            </section>
        </div>
    )
}

export default Hero