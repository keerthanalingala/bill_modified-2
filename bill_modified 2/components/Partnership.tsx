import React from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { MTSULogo } from './icons/MTSULogo';

const Partnership: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="flex justify-center">
                        <div className="bg-blue-100 rounded-full w-96 h-56 flex items-center justify-center">
                             <MTSULogo className="h-28" />
                        </div>
                    </div>
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Proudly Partnered with Middle Tennessee State University</h2>
                        <p className="font-semibold text-brand-blue mb-6">MTSU Computer Science</p>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            This system was made possible with the partnership of MTSU’s Computer Science department and Software Engineering class. Almost 40 students have had the opportunity to work with a modern Javascript front-end framework, a highly distributed Python server, cutting-edge AI, and gain experience with the Google Cloud Platform.
                        </p>
                        <a href="#" className="inline-flex items-center gap-2 bg-brand-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition-all shadow-lg">
                            Partnered Site <ArrowRightIcon className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partnership;