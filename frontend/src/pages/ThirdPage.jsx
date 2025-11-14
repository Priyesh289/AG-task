import React from 'react'
import { assets } from '../assets/assets';
const ThirdPage = () => {
    const features = [
        {
            id: 1,
            title: "Coach Connect",
            text: "Lorem ipsum dolor sit amet consectetur. Quis faucibus sed id tortor malesuada ultricies aliquet.",
            icon:assets.img1
        },
        {
            id: 2,
            title: "Categorized Content",
            text: "Lorem ipsum dolor sit amet consectetur. Nibh morbi morbi eget dolor odio fames aliquam.",
            icon:assets.img2
        },
        {
            id: 3,
            title: "Moderate View",
            text: "Lorem ipsum dolor sit amet consectetur. Eget pharetra id aliquet mauris leo et.",
            icon:assets.img1
        },
        {
            id: 4,
            title: "Text Content",
            text: "Lorem ipsum dolor sit amet consectetur. Risus dolor vitae etiam sit convallis quis nisi fermentum.",
            icon:assets.img2
        },
        {
            id: 5,
            title: "Video Content",
            text: "Lorem ipsum dolor sit amet consectetur. Integer gravida risus urna in egestas justo a rhoncus.",
            icon:assets.img1
        },
        {
            id: 6,
            title: "Feature Rich",
            text: "Lorem ipsum dolor sit amet consectetur. Quis et viverra nec dolor non ornare arcu amet velit.",
            icon:assets.img2
        },
    ];

    return (
        <section className="w-full bg-[#1E1E1E] text-gray-200 py-16">
            <div className="max-w-6xl mx-auto px-6">
                {/* header */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                        The best site to connect with intellectual Coaches.
                    </h2>
                    <p className="mt-4 max-w-3xl mx-auto text-sm md:text-base text-gray-400">
                        Lorem ipsum dolor sit amet, consectetur. Quis faucibus sed id tortor malesuada ultricies aliquet.
                        Eget pharetra id aliquet mauris leo et. Sagittis velit sed odio.
                    </p>
                </div>

                {/* features grid */}
                {/* BELOW md -> 2 columns; md and above -> 3 columns */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 items-start">
                    {features.map((f) => (
                        <div key={f.id} className="flex flex-col items-center text-center px-4">
                            {/* circular icon */}
                            <div className="w-14 h-14 rounded-full bg-orange-400 flex items-center justify-center shadow-md mb-4 flex-shrink-0">
                                <img src={f.icon} alt={f.title} className="w-5" />
                            </div>

                            {/* title */}
                            <h3 className="font-semibold text-white text-base md:text-lg mb-2">
                                {f.title}
                            </h3>

                            {/* description */}
                            <p className="text-sm text-gray-300 max-w-[220px]">
                                {f.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ThirdPage