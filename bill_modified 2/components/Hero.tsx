
import React from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

const BillSummaryCard: React.FC<{ title: string; content: string; className?: string }> = ({ title, content, className }) => (
    <div className={`bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg w-72 ${className}`}>
        <h3 className="font-bold text-brand-dark mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{content}</p>
    </div>
);

const Hero: React.FC = () => {
    const billContent = "This bill prohibits the destruction of a protected memorial or any structure, plaque, statue, or monument on public property that commemorates a civil rights event or a covered civil rights figure. The bill requires the United States Commission on Civil Rights to develop and submit to the Attorney General a list of civil rights events and figures as follows: (1) memorializes the struggle to secure equal rights for groups suffering discrimination...";
    
    return (
        <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-white"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 md:py-28">
                <div className="grid md:grid-cols-2 gap-10 items-center">
                    <div className="max-w-xl text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark leading-tight mb-4">
                            Meet the AI that explains what the government is actually doing
                        </h1>
                        <p className="text-lg text-gray-600 mb-8">
                            Our AI directly summarizes official US government bills to inform you, instead of confusing you.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a href="#" className="flex items-center justify-center gap-2 bg-brand-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition-all shadow-lg">
                                Current Bills <ArrowRightIcon className="w-5 h-5" />
                            </a>
                            <a href="#" className="flex items-center justify-center gap-2 bg-brand-orange text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-all shadow-lg">
                                Summarize Your Bill <ArrowRightIcon className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                    <div className="relative hidden md:flex justify-center items-center h-96">
                        <BillSummaryCard title="Civil Rights Legacy Protection Act" content={billContent} className="transform rotate-[-3deg] translate-x-4 translate-y-8" />
                        <BillSummaryCard title="Civil Rights Legacy Protection Act" content={billContent} className="z-10 transform scale-105" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
