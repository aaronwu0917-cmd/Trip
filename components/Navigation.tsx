import React from 'react';
import { Map, Briefcase } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setTab: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t border-[#EBE9E2] pb-6 pt-3 z-50 shadow-2xl">
      <div className="flex justify-around items-center h-12 px-2">
        <button 
          onClick={() => setTab('itinerary')} 
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === 'itinerary' ? 'text-[#3E3B38] scale-110' : 'text-[#888078]'}`}
        >
          <Map className={`w-5 h-5 ${activeTab === 'itinerary' ? 'stroke-[2.5px]' : ''}`} />
          <span className="text-[10px] font-bold tracking-widest">行程</span>
        </button>
        <button 
          onClick={() => setTab('tools')} 
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === 'tools' ? 'text-[#3E3B38] scale-110' : 'text-[#888078]'}`}
        >
          <Briefcase className={`w-5 h-5 ${activeTab === 'tools' ? 'stroke-[2.5px]' : ''}`} />
          <span className="text-[10px] font-bold tracking-widest">道具</span>
        </button>
      </div>
    </nav>
  );
};

export default Navigation;