
import React from 'react';
import { InfoIcon } from './icons/InfoIcon';

const Disclaimer: React.FC = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto border-2 border-orange-300 bg-orange-50 rounded-lg p-6 flex items-start gap-4">
                    <div className="flex-shrink-0">
                        <InfoIcon className="w-8 h-8 text-orange-500" />
                    </div>
                    <div>
                        <h3 className="font-bold text-brand-dark mb-1">Disclaimer</h3>
                        <p className="text-gray-600">
                            Our model is specifically designed to summarize federal legislation. This includes, but is not limited to bills, acts, and amendments. Submitting other types of documents, including unsupported formats, may lead to unexpected or inaccurate results.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Disclaimer;
