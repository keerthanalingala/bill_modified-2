
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Mission from './components/Mission';
import RecentBills from './components/RecentBills';
import Partnership from './components/Partnership';
import Disclaimer from './components/Disclaimer';
import Connect from './components/Connect';
import Footer from './components/Footer';
import Modal from './components/Modal';

const App: React.FC = () => {
    const [isContactModalOpen, setContactModalOpen] = useState(false);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would handle form submission, e.g., send data to a server
        alert('Thank you for your message!');
        setContactModalOpen(false);
    };

    return (
        <div className="bg-white">
            <Header onContactClick={() => setContactModalOpen(true)} />
            <main>
                <Hero />
                <Mission />
                <RecentBills />
                <Partnership />
                <Disclaimer />
                <Connect onContactClick={() => setContactModalOpen(true)} />
            </main>
            <Footer />

            <Modal isOpen={isContactModalOpen} onClose={() => setContactModalOpen(false)} title="Contact Us">
                <form onSubmit={handleFormSubmit}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
                        <input type="text" id="name" name="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue transition" required placeholder="Your Name" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                        <input type="email" id="email" name="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue transition" required placeholder="your.email@example.com" />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Message</label>
                        <textarea id="message" name="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue transition" required placeholder="How can we help?"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-brand-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition-all shadow-md">
                        Send Message
                    </button>
                </form>
            </Modal>
        </div>
    );
};

export default App;
