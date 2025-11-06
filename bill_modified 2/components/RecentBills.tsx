import React, { useState } from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

const bills = [
    {
        title: 'English Language Unity Act of 2023',
        summary: 'This bill requires the Department of Homeland Security (DHS) to issue for public notice and comment a proposed rule for uniform testing of English language ability of candidates for naturalization, based on the principles that: (1) all citizens should be able to read and understand generally the English language text of the Declaration of Independence, the Constitution, and the laws of the United States which are made in pursuance thereof; and (2) any exceptions to this standard should be limited to extraordinary circumstances, such as asylum.'
    },
    {
        title: 'Civil Rights Legacy Protection Act',
        summary: 'Prohibits the destruction of a protected memorial or any structure on public property that commemorates a civil rights event. It requires the U.S. Commission on Civil Rights to develop a list of such events and figures, securing rights for groups suffering from discrimination.'
    },
    {
        title: 'Future of AI Act',
        summary: 'Establishes a commission to study and report on the development and use of artificial intelligence. The commission will provide recommendations on how to promote innovation while mitigating risks associated with AI, ensuring ethical and responsible deployment across sectors.'
    },
];

const RecentBills: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? bills.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex === bills.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };
    
    const goToSlide = (slideIndex: number) => {
        setCurrentIndex(slideIndex);
    }

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-dark mb-12">Recent bills summarized by our AI</h2>
                <div className="max-w-4xl mx-auto bg-brand-blue text-white rounded-2xl p-10 md:p-16 relative shadow-2xl">
                    <div className="flex flex-col items-center justify-center text-center">
                        <div className="overflow-hidden relative w-full min-h-[16rem] md:min-h-[14rem]">
                            {bills.map((bill, index) => (
                                <div key={index} className="absolute inset-0 transition-opacity duration-700 ease-in-out" style={{ opacity: index === currentIndex ? 1 : 0 }}>
                                    <h3 className="text-2xl md:text-3xl font-bold mb-4">{bill.title}</h3>
                                    <p className="text-blue-100 leading-relaxed">{bill.summary}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8">
                            <a href="#" className="flex items-center gap-2 bg-white text-brand-blue font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-all">
                                    View Full Bill <ArrowRightIcon className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <button onClick={prevSlide} className="absolute top-1/2 left-4 md:-left-6 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-200 transition">
                        <ChevronLeftIcon className="w-6 h-6 text-brand-dark" />
                    </button>
                    <button onClick={nextSlide} className="absolute top-1/2 right-4 md:-right-6 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-200 transition">
                        <ChevronRightIcon className="w-6 h-6 text-brand-dark" />
                    </button>
                </div>
                <div className="flex justify-center mt-6 space-x-2">
                    {bills.map((_, index) => (
                        <button key={index} onClick={() => goToSlide(index)} className={`w-3 h-3 rounded-full transition-colors ${currentIndex === index ? 'bg-brand-blue' : 'bg-gray-300'}`}></button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RecentBills;