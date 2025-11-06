import React from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface ConnectProps {
    onContactClick: () => void;
}

const Connect: React.FC<ConnectProps> = ({ onContactClick }) => {
    return (
        <section className="py-10 flex justify-center">
            <div className="w-full max-w-md bg-white rounded-2xl py-3 px-6 flex flex-col sm:flex-row justify-between items-center shadow-xl border border-gray-100 gap-4">
                <h2 className="text-lg font-bold text-gray-900 text-center sm:text-left">
                    <span className="text-blue-600">Connect</span> with us
                </h2>
                <button
                    onClick={onContactClick}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold py-2 px-5 rounded-lg hover:bg-blue-700 transition-all shadow-md flex-shrink-0"
                >
                    Contact Us <ArrowRightIcon className="w-5 h-5" />
                </button>
            </div>
        </section>
    );
};

export default Connect;