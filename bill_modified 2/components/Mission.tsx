
import React from 'react';
import { TargetIcon } from './icons/TargetIcon';
import { BuildingIcon } from './icons/BuildingIcon';
import { HandshakeIcon } from './icons/HandshakeIcon';

const MissionCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center text-center">
        <div className="bg-gray-100 p-4 rounded-full mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-brand-dark mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{children}</p>
    </div>
);

const Mission: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-dark mb-12">Our Mission</h2>
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <MissionCard icon={<TargetIcon className="w-8 h-8 text-brand-dark" />} title="Accurate">
                        We aims to provide accurate summary. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </MissionCard>
                    <MissionCard icon={<BuildingIcon className="w-8 h-8 text-brand-dark" />} title="Non-partisan">
                        Our service lets voters and legislators quickly view key details from any bill, act, or amendment. Founded by recent graduates and a Marine Corps veteran, we’ve all been personally impacted by federal laws.
                    </MissionCard>
                    <MissionCard icon={<HandshakeIcon className="w-8 h-8 text-brand-dark" />} title="Easy">
                        It aims to bring important information to any voter that can access this site, that would ordinarily be difficult to obtain.
                    </MissionCard>
                </div>
            </div>
        </section>
    );
};

export default Mission;
