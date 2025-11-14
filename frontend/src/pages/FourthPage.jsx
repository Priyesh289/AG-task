import React from 'react'
import { assets } from '../assets/assets';
const FourthPage = () => {
    const testimonials = [
        {
            id: 1,
            text:
                "Lorem ipsum dolor sit amet consectetur. Mi bibendum quam tristique proin convallis id et pellentesque dui. Lectus luctus ut varius in purus. Sed faucibus convallis morbi vitae.",
            name: "User #1",
            role: "Beta Tester",
            avatar: assets.testimonial1,
        },
        {
            id: 2,
            text:
                "Lorem ipsum dolor sit amet consectetur. Lobortis quis pellentesque mauris nulla ut. Integer netus volutpat et donec semper ut at curabitur ac. Phasellus rhoncus eget mauris pellentesque eu.",
            name: "User #2",
            role: "",
            avatar: assets.testimonial2,
        },
        {
            id: 3,
            text:
                "Lorem ipsum dolor sit amet consectetur. Elit sit dui ligula nunc elementum. Nullam pharetra congue dui adipiscing tempor aliquet dictum. Tristique enim eget euismod tincidunt vulputate non.",
            name: "User #3",
            role: "",
            avatar: assets.testimonial3,
        },
    ];

    return (
        <section className="w-full bg-[#121312] text-gray-200 py-16">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                        Don't take our word for it
                    </h2>
                    <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-gray-400">
                        We've asked random both men and women to try our platform and this is what they had to say.
                    </p>
                </div>

                {/* Grid: 1 column below md, 3 columns at md and above */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                    {testimonials.map((t) => (
                        <article
                            key={t.id}
                            className="bg-[#0b0c0d] border border-transparent hover:border-gray-700 transition-shadow rounded-xl p-6 flex flex-col justify-between shadow-xl min-h-[280px]"
                        >
                            {/* Quote icon + text */}
                            <div>
                                
                                <div className="mb-4">
                                    {t.quoteIcon || (
                                        <svg
                                            className="w-6 h-6 text-gray-300"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path d="M7.17 6A5.002 5.002 0 002 11v5a3 3 0 003 3h5a3 3 0 003-3v-5a7 7 0 00-6.83-5zM21.17 6A5.002 5.002 0 0016 11v5a3 3 0 003 3h1a1 1 0 001-1v-7a7 7 0 00-0.83-5z" />
                                        </svg>
                                    )}
                                </div>

                                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                                    {t.text}
                                </p>
                            </div>

                            {/* Avatar + name/role */}
                            <div className="mt-6 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-600 overflow-hidden flex items-center justify-center">
                                    {t.avatar ? (
                                        <img src={t.avatar} alt={`${t.name} avatar`} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-sm text-white">{t.name?.charAt(0) ?? "U"}</span>
                                    )}
                                </div>

                                <div className="text-left">
                                    <div className="text-sm font-semibold text-white">{t.name}</div>
                                    {t.role ? (
                                        <div className="text-xs text-gray-400">{t.role}</div>
                                    ) : null}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* optional: small pager/dots centered (non-functional static dots) */}
                <div className="mt-8 flex justify-center">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-gray-500"></span>
                        <span className="w-2 h-2 rounded-full bg-gray-500/60"></span>
                        <span className="w-2 h-2 rounded-full bg-gray-500/60"></span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FourthPage