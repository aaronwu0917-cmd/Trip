import React, { useState, useEffect } from 'react';
import ItineraryView from './views/ItineraryView';
import ToolsView from './views/ToolsView';
import Navigation from './components/Navigation';
import { defaultHotelBookings } from './constants';
import { HotelBooking } from './types';

const App: React.FC = () => {
    const [tab, setTab] = useState('itinerary');
    const [hotels, setHotels] = useState<HotelBooking[]>(() => {
        const saved = localStorage.getItem('hotels_v28');
        return saved ? JSON.parse(saved) : defaultHotelBookings;
    });

    useEffect(() => {
        localStorage.setItem('hotels_v28', JSON.stringify(hotels));
    }, [hotels]);

    return (
        <div className="min-h-screen bg-[#F9F8F4] pb-24">
            <main>
                {tab === 'itinerary' && <ItineraryView hotels={hotels} />}
                {tab === 'tools' && <ToolsView hotels={hotels} onUpdateHotels={setHotels} />}
            </main>
            <Navigation activeTab={tab} setTab={setTab} />
        </div>
    );
};

export default App;