
import React, { useState, useEffect, useRef } from 'react';
import { Bed, Pencil, MapPin, Bus, Train, Ship, Utensils, Camera, Trash2, PlusCircle, Map, CalendarDays, Navigation } from 'lucide-react';
import { defaultItineraryData, detailContent, transportSchedules, CITY_COORDINATES } from '../constants';
import { DaySchedule, ItineraryItem, WeatherInfo, HotelBooking } from '../types';
import { WeatherButton, ScheduleCard, MenuCard, AddItemModal, UndoToast, DayMapModal, NavigatorModal } from '../components/SharedComponents';

const getGoogleSearchUrl = (q: string) => `https://www.google.com/search?q=${encodeURIComponent(q)}`;

interface ItineraryViewProps {
    hotels: HotelBooking[];
}

const ItineraryView: React.FC<ItineraryViewProps> = ({ hotels }) => {
    const [itinerary, setItinerary] = useState<DaySchedule[]>(() => {
        const saved = localStorage.getItem('myItinerary_v28');
        return saved ? JSON.parse(saved) : defaultItineraryData;
    });
    const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
    const [isAddingDayIdx, setIsAddingDayIdx] = useState<number | null>(null);
    const [isEditing, setIsEditing] = useState<Record<number, boolean>>({});
    const [undoData, setUndoData] = useState<{ dayIdx: number, itemIdx: number, item: ItineraryItem } | null>(null);
    const undoTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [weatherData, setWeatherData] = useState<Record<string, WeatherInfo>>({});
    
    // Map State
    const [activeMapDayIdx, setActiveMapDayIdx] = useState<number | null>(null);

    // Navigator State
    const [showNavigator, setShowNavigator] = useState(false);

    useEffect(() => {
        localStorage.setItem('myItinerary_v28', JSON.stringify(itinerary));
    }, [itinerary]);

    useEffect(() => {
        let isMounted = true;
        const fetchWeather = async () => {
            const uniqueCities: string[] = Array.from(new Set(itinerary.map(d => d.city)));
            const newWeatherData: Record<string, WeatherInfo> = {};

            await Promise.all(uniqueCities.map(async (city) => {
                const coords = CITY_COORDINATES[city];
                if (!coords) return;
                try {
                    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,weather_code&timezone=auto`);
                    if (!res.ok) throw new Error('Network error');
                    const data = await res.json();
                    
                    const code = data.current.weather_code;
                    const temp = Math.round(data.current.temperature_2m) + "°";
                    
                    let icon: WeatherInfo['icon'] = 'cloud';
                    // WMO Weather Interpretation
                    if (code === 0) icon = 'sun';
                    else if (code >= 1 && code <= 3) icon = 'cloud';
                    else if (code >= 45 && code <= 48) icon = 'cloud';
                    else if (code >= 51 && code <= 67) icon = 'rain';
                    else if (code >= 71 && code <= 77) icon = 'snow';
                    else if (code >= 80 && code <= 82) icon = 'rain';
                    else if (code >= 85 && code <= 86) icon = 'snow';
                    else if (code >= 95) icon = 'rain';

                    if (isMounted) {
                        newWeatherData[city] = { temp, icon };
                    }
                } catch (e) {
                    console.error("Weather fetch failed for " + city, e);
                }
            }));
            
            if (isMounted && Object.keys(newWeatherData).length > 0) {
                setWeatherData(prev => ({ ...prev, ...newWeatherData }));
            }
        };

        fetchWeather();
        return () => { isMounted = false; };
    }, []);

    const toggleItem = (dayIdx: number, itemIdx: number) => {
        const key = `${dayIdx}-${itemIdx}`;
        setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const toggleEditMode = (dayIdx: number) => setIsEditing(prev => ({ ...prev, [dayIdx]: !prev[dayIdx] }));

    const deleteItem = (dayIdx: number, itemIdx: number) => {
        const itemToDelete = itinerary[dayIdx].items[itemIdx];
        const newItinerary = [...itinerary];
        newItinerary[dayIdx].items.splice(itemIdx, 1);
        setItinerary(newItinerary);

        if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
        setUndoData({ dayIdx, itemIdx, item: itemToDelete });
        undoTimeoutRef.current = setTimeout(() => setUndoData(null), 4000);
    };

    const handleUndo = () => {
        if (!undoData) return;
        const newItinerary = [...itinerary];
        newItinerary[undoData.dayIdx].items.splice(undoData.itemIdx, 0, undoData.item);
        setItinerary(newItinerary);
        setUndoData(null);
        if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
    };

    const addItem = (newItem: Partial<ItineraryItem>) => {
        if (isAddingDayIdx === null) return;
        const newItinerary = [...itinerary];
        newItinerary[isAddingDayIdx].items.push(newItem as ItineraryItem);
        setItinerary(newItinerary);
        setIsAddingDayIdx(null);
    };

    const getHotelForDate = (dateStr: string) => {
        const [m, d] = dateStr.split('/');
        const currentTs = new Date(2026, parseInt(m) - 1, parseInt(d), 12, 0, 0).getTime();

        return hotels.find(h => {
            const startParts = h.checkIn.split('-');
            const endParts = h.checkOut.split('-');
            const startTs = new Date(parseInt(startParts[0]), parseInt(startParts[1]) - 1, parseInt(startParts[2]), 12, 0, 0).getTime();
            const endTs = new Date(parseInt(endParts[0]), parseInt(endParts[1]) - 1, parseInt(endParts[2]), 12, 0, 0).getTime();
            return currentTs >= startTs && currentTs < endTs;
        });
    };

    const scrollToDay = (dayIdx: number) => {
        const element = document.getElementById(`day-${dayIdx}`);
        if (element) {
            const headerOffset = 20; 
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setShowNavigator(false);
        }
    };

    return (
        <div className="pb-24 max-w-xl mx-auto fade-in p-4 pt-safe relative">
            {undoData && <UndoToast message="已刪除項目" onUndo={handleUndo} />}
            {isAddingDayIdx !== null && <AddItemModal onClose={() => setIsAddingDayIdx(null)} onAdd={addItem} />}
            
            <NavigatorModal 
                isOpen={showNavigator}
                onClose={() => setShowNavigator(false)}
                items={itinerary}
                onJump={scrollToDay}
            />

            {activeMapDayIdx !== null && itinerary[activeMapDayIdx] && (
                <DayMapModal 
                    isOpen={true} 
                    onClose={() => setActiveMapDayIdx(null)} 
                    dayTitle={`${itinerary[activeMapDayIdx].date} ${itinerary[activeMapDayIdx].title}`}
                    city={itinerary[activeMapDayIdx].city}
                    items={itinerary[activeMapDayIdx].items}
                />
            )}

            <header className="mb-6 px-2 flex justify-between items-center sticky top-0 z-40 bg-[#F9F8F4]/90 backdrop-blur py-2">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-[#2B2B2B]">行程</h1>
                    <p className="text-sm text-[#6B7280]">March 9 - 26, 2026</p>
                </div>
                <button 
                    onClick={() => setShowNavigator(true)}
                    className="flex items-center gap-2 bg-white px-3 py-2 rounded-full border border-[#EBE9E2] text-[#3E3B38] font-bold text-xs shadow-sm hover:bg-[#EBE9E2] transition-colors"
                >
                    <CalendarDays className="w-4 h-4 text-[#516E7F]" />
                    <span>跳轉</span>
                </button>
            </header>
            <div className="space-y-6">
                {itinerary.map((day, dayIdx) => {
                    let dateColor = "text-[#2B2B2B]";
                    if (day.city.includes("布達佩斯")) { dateColor = "text-[#D66A54]"; }
                    if (day.city.includes("維也納")) { dateColor = "text-[#DC2626]"; }
                    if (day.city.includes("薩爾斯堡") || day.city.includes("哈修塔特")) { dateColor = "text-[#7A8F68]"; }
                    if (day.city.includes("慕尼黑")) { dateColor = "text-[#D4AF37]"; }

                    const displayWeather = weatherData[day.city] || day.weather;
                    const booking = getHotelForDate(day.date);
                    const hotelName = booking ? booking.name : (day.stay || "未安排住宿");

                    return (
                        <div id={`day-${dayIdx}`} key={dayIdx} className="bg-white rounded-2xl border border-[#EBE9E2] shadow-sm overflow-hidden scroll-mt-24 transition-all duration-500">
                            <div className="p-5 flex justify-between items-start relative">
                                <div className="flex gap-4 relative z-10">
                                    <div className="flex flex-col items-center shrink-0 w-16 border-r border-[#EBE9E2] pr-4 mr-1">
                                        <span className={`text-5xl font-serif font-bold leading-none ${dateColor}`}>{day.day}</span>
                                        <span className="text-[10px] font-bold text-[#888078] uppercase tracking-widest mt-1">{day.week}</span>
                                    </div>

                                    <div className="pt-0.5">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className={`text-[10px] font-bold uppercase tracking-wider border px-2 py-0.5 rounded-full ${dateColor} border-current bg-white`}>{day.city}</span>
                                            {day.localCity && <span className="text-[10px] font-bold text-[#888078] tracking-wide">{day.localCity}</span>}
                                        </div>
                                        <h2 className="text-lg font-bold text-[#3E3B38] leading-tight">{day.title}</h2>
                                        <div className="text-xs text-[#888078] mt-1 flex items-center gap-1">
                                            <Bed className="w-3 h-3" /> {hotelName}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 relative z-10 pt-1">
                                    <WeatherButton weather={displayWeather} city={day.city} />
                                    <button onClick={() => setActiveMapDayIdx(dayIdx)} className="p-2 rounded-full w-10 h-10 flex items-center justify-center bg-white border border-[#EBE9E2] text-[#888078] hover:bg-[#F9F8F4] transition-colors">
                                        <Map className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => toggleEditMode(dayIdx)} className={`p-2 rounded-full w-10 h-10 flex items-center justify-center transition-colors ${isEditing[dayIdx] ? 'bg-[#3E3B38] text-white' : 'bg-white border border-[#EBE9E2] text-[#888078]'}`}>
                                        <Pencil className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="px-5 pb-4 space-y-5 relative">
                                <div className="absolute left-[2.2rem] top-0 bottom-6 w-px bg-[#EBE9E2] z-0"></div>
                                {day.items.map((item, i) => {
                                    const isExpanded = expandedItems[`${dayIdx}-${i}`];
                                    let Icon = MapPin;
                                    let iconBg = "bg-[#7A8F68]";
                                    
                                    if (item.type === "trans") {
                                        Icon = item.transType === 'bus' ? Bus : (item.transType === 'mixed' ? Ship : Train);
                                        iconBg = "bg-[#516E7F]";
                                    }
                                    if (item.type === "food") { Icon = Utensils; iconBg = "bg-[#D66A54]"; }
                                    if (item.type === "optional") { Icon = Camera; iconBg = "bg-[#888078]"; }

                                    const detail = item.id ? detailContent[item.id] : item.detail;
                                    const schedule = item.scheduleId ? transportSchedules[item.scheduleId] : null;

                                    return (
                                        <div key={i} className={`relative pl-12 py-1 ${item.type === 'optional' ? 'opacity-70' : ''}`}>
                                            <div onClick={() => toggleItem(dayIdx, i)} className={`absolute left-0 top-1 w-8 h-8 rounded-full ${iconBg} text-white flex items-center justify-center z-10 shadow-sm border-[3px] border-[#F9F8F4] cursor-pointer transition-transform hover:scale-110`}>
                                                <Icon className="w-4 h-4" />
                                            </div>

                                            <div className="flex gap-2">
                                                {/* Main Item Content */}
                                                <div onClick={() => toggleItem(dayIdx, i)} className="cursor-pointer group flex-1">
                                                    <div className="flex justify-between items-start">
                                                        <h3 className="font-bold text-[#3E3B38] text-[15px] leading-tight group-hover:text-[#D66A54] transition-colors">
                                                            {item.title} {item.type === 'optional' && <span className="text-[10px] bg-[#F3F4F6] px-1 rounded font-normal text-[#888078] border border-[#EBE9E2]">順遊</span>}
                                                        </h3>
                                                    </div>
                                                    <div className="text-xs text-[#888078] font-mono mt-1 flex items-center gap-2">
                                                        {item.time && <span>{item.time}</span>}
                                                        {item.localTitle && <span className="text-[#516E7F] italic">{item.localTitle}</span>}
                                                        {item.stayTime && <span className="bg-[#EBE9E2] px-1.5 py-0.5 rounded text-[10px] text-[#2B2B2B] not-italic">停留 {item.stayTime}</span>}
                                                    </div>
                                                    <p className="text-sm text-[#555] mt-1.5 line-clamp-1 leading-relaxed">{item.desc}</p>
                                                </div>

                                                {/* Nav Button */}
                                                {item.coordinates && !isEditing[dayIdx] && (
                                                     <a 
                                                        href={`https://www.google.com/maps/dir/?api=1&destination=${item.coordinates[0]},${item.coordinates[1]}&travelmode=walking`}
                                                        target="_blank"
                                                        rel="noreferrer" 
                                                        className="self-start mt-0.5 p-1.5 rounded-lg text-[#516E7F] bg-white border border-[#EBE9E2] shadow-sm active:scale-95 transition-transform"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <Navigation className="w-3.5 h-3.5" />
                                                    </a>
                                                )}
                                            </div>

                                            {isExpanded && !isEditing[dayIdx] && (
                                                <div className="mt-4 expand-enter border-t border-[#EBE9E2] pt-4">
                                                    {/* Expanded Content */}
                                                    <div className="space-y-4 p-1">
                                                        {item.type === 'trans' && schedule && <ScheduleCard schedule={schedule} scheduleId={item.scheduleId || ''} />}

                                                        {item.card && (
                                                            <div className="bg-[#EBE9E2] p-4 rounded-xl text-center border-2 border-[#D6D3D1] border-dashed mt-2">
                                                                <p className="text-xs text-[#888078] uppercase tracking-widest mb-1">{item.card.lang}</p>
                                                                <h2 className="text-xl font-serif font-bold text-[#3E3B38] mb-0.5">{item.card.local}</h2>
                                                                <p className="text-xs text-[#516E7F]">{item.card.title}</p>
                                                            </div>
                                                        )}

                                                        {item.menu && <MenuCard menu={item.menu} />}

                                                        {(detail?.intro || detail?.tips) && (
                                                            <div className="space-y-3 text-sm text-[#3E3B38]">
                                                                {detail.intro && <div><strong className="text-[#D66A54] block text-xs mb-1 uppercase tracking-wider">簡介</strong><p className="leading-relaxed">{detail.intro}</p></div>}
                                                                {detail.tips && <div className="bg-[#F0FDF4] p-3 rounded-lg border border-[#DCFCE7] text-[#166534] text-xs whitespace-pre-line"><strong className="text-[#166534] block mb-1">撇步</strong>{detail.tips}</div>}
                                                                <a href={getGoogleSearchUrl(item.mapQuery || item.title || "")} target="_blank" rel="noreferrer" className="block w-full text-center bg-[#3E3B38] text-white py-2 rounded-lg font-bold text-xs mt-2 hover:bg-[#2B2B2B] transition-colors">Google 搜尋更多</a>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {isEditing[dayIdx] && (
                                                <button onClick={() => deleteItem(dayIdx, i)} className="absolute right-0 top-1 p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                            {isEditing[dayIdx] && (
                                <button onClick={() => setIsAddingDayIdx(dayIdx)} className="w-full py-3 text-center text-[#EA580C] hover:bg-[#FFF7ED] text-sm font-bold transition-colors border-t border-[#EBE9E2] flex items-center justify-center gap-1">
                                    <PlusCircle className="w-4 h-4" /> 新增行程
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ItineraryView;
