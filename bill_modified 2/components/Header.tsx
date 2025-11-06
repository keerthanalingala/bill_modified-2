
import React from 'react';


interface HeaderProps {
    onContactClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
    const navItems = ['Home', 'Current Bills', 'About Us', 'Our Team'];

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-10">
                        <div className="flex-shrink-0">
                            <div className="flex items-center space-x-2">
                                <img
                                    src="/images/logo.png"
                                    alt="WhatsintheBill.AI Logo"
                                    className="w-14 h-14 object-contain rounded-full"
                                />
                                <div className="flex flex-col">
                                    <span className="font-bold text-sm text-brand-blue tracking-wider">
                                        WHATINTHEBILL.AI
                                    </span>
                                    <span className="text-xs text-gray-500 tracking-widest">
                                        BILL SUMMARIES
                                    </span>
                                </div>
                            </div>


                        </div>
                        <nav className="hidden md:flex md:space-x-8">
                            {navItems.map((item, index) => (
                                <a
                                    key={item}
                                    href="#"
                                    className={`font-semibold text-gray-600 hover:text-brand-blue transition-colors ${index === 0 ? 'text-brand-blue' : ''}`}
                                >
                                    {item}
                                </a>
                            ))}
                            <button
                                onClick={onContactClick}
                                className="font-semibold text-gray-600 hover:text-brand-blue transition-colors"
                            >
                                Contact Us
                            </button>
                        </nav>
                    </div>
                    <div className="flex items-center">
                        <a href="#" className="bg-brand-orange text-white font-bold py-2 px-5 rounded-lg hover:bg-opacity-90 transition-all shadow-md">
                            Summarize Bill
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
