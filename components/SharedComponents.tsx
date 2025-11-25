
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Sun, Cloud, CloudRain, Snowflake, Bus, Train, Ship, Search, Utensils, Undo2, X, MapPin, Navigation } from 'lucide-react';
import { WeatherInfo, ScheduleItem, MenuItem, ItineraryItem, ItineraryType, DaySchedule } from '../types';
import { routeKeywords, CITY_COORDINATES } from '../constants';

declare global {
  interface Window {
    L: any;
  }
}

// --- Helpers ---
const getGoogleSearchUrl = (q: string) => `https://www.google.com/search?q=${encodeURIComponent(q)}`;
const getWeatherUrl = (c: string) => `https://www.google.com/search?q=weather+${c}+march+2026`;

// --- Weather Button ---
export const WeatherButton: React.FC<{ weather?: WeatherInfo; city: string }> = ({ weather, city }) => {
    if (!weather || !weather.icon) return null;

    const Icon = () => {
        switch (weather.icon) {
            case 'sun': return <Sun className="w-5 h-5 text-amber-500" />;
            case 'rain': return <CloudRain className="w-5 h-5 text-blue-500" />;
            case 'snow': return <Snowflake className="w-5 h-5 text-sky-300" />;
            default: return <Cloud className="w-5 h-5 text-gray-400" />;
        }
    };

    return (
        <a href={getWeatherUrl(city)} target="_blank" rel="noreferrer" className="flex items-center justify-center h-10 px-3 bg-white rounded-full shadow-sm border border-[#EBE9E2] text-[#3E3B38] active:scale-95 transition-transform gap-1.5 min-w-[2.5rem]">
            <Icon />
            {weather.temp && <span className="text-xs font-bold font-mono pt-0.5">{weather.temp}</span>}
        </a>
    );
};

// --- Schedule Card ---
export const ScheduleCard: React.FC<{ schedule: ScheduleItem[]; scheduleId: string }> = ({ schedule, scheduleId }) => {
    const routeName = routeKeywords[scheduleId] || "schedule";
    
    // Group by type
    const groups = schedule.reduce((acc, item) => {
        if (!acc[item.type]) acc[item.type] = [];
        acc[item.type].push(item);
        return acc;
    }, {} as Record<string, ScheduleItem[]>);

    return (
        <div className="mt-3 space-y-4">
            {Object.entries(groups).map(([type, items]: [string, ScheduleItem[]]) => {
                const TypeIcon = type === 'Bus' ? Bus : (type === 'Ferry' ? Ship : Train);
                const typeLabel = type === 'S-Bahn' ? 'S-Bahn 鐵路' : (type === 'Bus' ? '巴士 Bus' : (type === 'Ferry' ? '渡輪 Ferry' : '火車 Train'));
                const specificSearchUrl = getGoogleSearchUrl(`${routeName} ${type} schedule`);

                return (
                    <div key={type} className="bg-[#FDFCF8] p-3 rounded-lg border border-[#EBE9E2]">
                        <div className="flex justify-between items-center mb-2 pb-2 border-b border-[#EBE9E2]">
                            <div className="text-xs font-bold text-[#516E7F] flex items-center gap-1">
                                <TypeIcon className="w-3 h-3" /> {typeLabel}
                            </div>
                            <a href={specificSearchUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[10px] font-bold text-white bg-[#516E7F] px-2 py-1 rounded-full hover:bg-[#3E4C59] transition-colors shadow-sm">
                                <Search className="w-3 h-3" /> 查時刻表
                            </a>
                        </div>
                        {items.map((s, i) => {
                             const specificSearch = getGoogleSearchUrl(`${s.name} ${routeName} schedule`);
                             return (
                                <div key={i} className="flex justify-between items-center text-xs text-[#3E3B38] border-b border-[#EBE9E2] last:border-0 pb-1.5 pt-1.5 last:pb-0">
                                    <div className="flex flex-col">
                                        <span className="font-bold">{s.time}</span>
                                        <span className="text-[10px] text-[#888078]">{s.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[#888078]">{s.price || s.desc}</span>
                                        <a href={specificSearch} target="_blank" rel="noreferrer" className="text-[#516E7F] p-1 rounded hover:bg-[#EBE9E2]"><Search className="w-3 h-3" /></a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                );
            })}
        </div>
    );
};

// --- Menu Card ---
export const MenuCard: React.FC<{ menu: MenuItem[] }> = ({ menu }) => (
    <div className="mt-3 bg-[#FFF5F5] p-3 rounded-lg border border-[#FED7D7] space-y-2">
        <div className="text-xs font-bold text-[#D66A54] mb-1 flex items-center gap-1">
            <Utensils className="w-3 h-3" /> 推薦必點
        </div>
        {menu.map((m, i) => (
            <div key={i} className="flex justify-between items-center text-xs border-b border-[#FED7D7] last:border-0 pb-1 last:pb-0">
                <span className="font-bold text-[#3E3B38]">{m.tw}</span>
                <span className="text-[#D66A54]">{m.local}</span>
            </div>
        ))}
    </div>
);

// --- Add Item Modal ---
interface AddItemModalProps {
    onClose: () => void;
    onAdd: (item: Partial<ItineraryItem>) => void;
}

export const AddItemModal: React.FC<AddItemModalProps> = ({ onClose, onAdd }) => {
    const [title, setTitle] = useState("");
    const [time, setTime] = useState("");
    const [type, setType] = useState<ItineraryType>("spot");
    const [desc, setDesc] = useState("");

    const handleSubmit = () => {
        if (!title) return;
        onAdd({ title, time, type, desc });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#3E3B38]/60 backdrop-blur-sm p-6 fade-in" onClick={onClose}>
            <div className="bg-[#F9F8F4] w-full max-w-sm rounded-2xl shadow-2xl p-6 scale-in" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-[#3E3B38] mb-4">新增行程</h3>
                <div className="space-y-3">
                    <input className="w-full p-3 rounded-lg border border-[#EBE9E2] bg-white text-[#3E3B38]" placeholder="標題" value={title} onChange={e=>setTitle(e.target.value)} />
                    <div className="flex gap-2">
                        <input className="flex-1 p-3 rounded-lg border border-[#EBE9E2] bg-white text-[#3E3B38]" placeholder="時間" value={time} onChange={e=>setTime(e.target.value)} />
                        <select className="p-3 rounded-lg border border-[#EBE9E2] bg-white text-[#3E3B38]" value={type} onChange={e=>setType(e.target.value as ItineraryType)}>
                            <option value="spot">景點</option>
                            <option value="food">美食</option>
                            <option value="trans">交通</option>
                            <option value="optional">順遊</option>
                        </select>
                    </div>
                    <input className="w-full p-3 rounded-lg border border-[#EBE9E2] bg-white text-[#3E3B38]" placeholder="備註" value={desc} onChange={e=>setDesc(e.target.value)} />
                </div>
                <div className="flex gap-3 mt-6">
                    <button onClick={onClose} className="flex-1 p-3 rounded-lg border border-[#EBE9E2] text-[#888078]">取消</button>
                    <button onClick={handleSubmit} className="flex-1 p-3 rounded-lg bg-[#3E3B38] text-white font-bold">新增</button>
                </div>
            </div>
        </div>
    );
};

// --- Undo Toast ---
export const UndoToast: React.FC<{ message: string; onUndo: () => void }> = ({ message, onUndo }) => {
    const portalRoot = document.getElementById('portal-root');
    if (!portalRoot) return null;

    return createPortal(
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#2B2B2B] text-white px-4 py-3 rounded-full shadow-xl flex items-center gap-4 z-[9999] fade-in toast-up w-max max-w-[90vw]">
            <span className="text-sm font-bold whitespace-nowrap">{message}</span>
            <button onClick={onUndo} className="text-[#DDB659] text-xs font-bold flex items-center gap-1 uppercase tracking-wider hover:text-white transition-colors">
                <Undo2 className="w-3 h-3" /> 復原
            </button>
        </div>,
        portalRoot
    );
};

// --- Navigator Modal ---
interface NavigatorModalProps {
    isOpen: boolean;
    onClose: () => void;
    items: DaySchedule[];
    onJump: (index: number) => void;
}

export const NavigatorModal: React.FC<NavigatorModalProps> = ({ isOpen, onClose, items, onJump }) => {
    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-[200] bg-[#3E3B38]/80 backdrop-blur-sm flex items-center justify-center p-4 fade-in" onClick={onClose}>
            <div className="bg-[#F9F8F4] w-full max-w-2xl rounded-2xl shadow-2xl p-6 scale-in" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-5 border-b border-[#EBE9E2] pb-3">
                    <h3 className="font-bold text-[#3E3B38] text-xl font-serif">快速跳轉</h3>
                    <button onClick={onClose} className="p-2 bg-white rounded-full text-[#888078] hover:bg-[#EBE9E2]">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-h-[70vh] overflow-y-auto custom-scroll">
                    {items.map((day, idx) => {
                        let dotColor = "bg-gray-400";
                        if (day.city.includes("布達佩斯")) dotColor = "bg-[#D66A54]";
                        if (day.city.includes("維也納")) dotColor = "bg-[#DC2626]";
                        if (day.city.includes("薩爾斯堡") || day.city.includes("哈修塔特")) dotColor = "bg-[#7A8F68]";
                        if (day.city.includes("慕尼黑")) dotColor = "bg-[#D4AF37]";

                        return (
                            <button 
                                key={idx} 
                                onClick={() => onJump(idx)}
                                className="w-full text-left p-3 rounded-xl bg-white border border-[#EBE9E2] hover:border-[#888078] hover:shadow-md transition-all flex flex-col items-start gap-1 group active:scale-95"
                            >
                                <div className="flex items-center gap-2 w-full">
                                    <div className={`w-2 h-2 rounded-full ${dotColor} shrink-0`} />
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-[11px] font-bold text-[#888078] font-mono">{day.date}</span>
                                        <span className="text-[10px] font-bold text-[#888078]/70 font-mono uppercase">{day.week}</span>
                                    </div>
                                </div>
                                <span className="text-sm font-bold text-[#3E3B38] group-hover:text-[#2B2B2B] truncate w-full">{day.city}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>,
        document.body
    );
};

// --- Day Map Modal ---
interface DayMapModalProps {
    isOpen: boolean;
    onClose: () => void;
    dayTitle: string;
    city: string;
    items: ItineraryItem[];
}

export const DayMapModal: React.FC<DayMapModalProps> = ({ isOpen, onClose, dayTitle, city, items }) => {
    const mapRef = useRef<any>(null);
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

    // Filter items with coordinates
    const mapItems = items.filter(item => item.coordinates);

    // Calculate Google Maps Route URL
    const getGoogleRouteUrl = () => {
        if (mapItems.length < 2) {
            if (mapItems.length === 1 && mapItems[0].mapQuery) {
                return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapItems[0].mapQuery)}`;
            }
            return null;
        }
        const origin = `${mapItems[0].coordinates![0]},${mapItems[0].coordinates![1]}`;
        const destination = `${mapItems[mapItems.length - 1].coordinates![0]},${mapItems[mapItems.length - 1].coordinates![1]}`;
        const waypoints = mapItems.slice(1, -1).map(item => `${item.coordinates![0]},${item.coordinates![1]}`).join('|');
        return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoints}&travelmode=walking`;
    };
    
    useEffect(() => {
        if (!isOpen) return;
        
        const timer = setTimeout(() => {
            if (mapContainerRef.current && !mapRef.current && window.L) {
                const L = window.L;
                const defaultCoords = CITY_COORDINATES[city] || { lat: 48.2082, lon: 16.3738 };
                const map = L.map(mapContainerRef.current, { zoomControl: false }).setView([defaultCoords.lat, defaultCoords.lon], 13);
                
                L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
                    subdomains: 'abcd',
                    maxZoom: 20
                }).addTo(map);

                const bounds = L.latLngBounds([]);
                const latLngs: any[] = [];
                let hasMarkers = false;

                mapItems.forEach((item, index) => {
                    if (item.coordinates) {
                        const iconColor = item.type === 'food' ? '#D66A54' : (item.type === 'trans' ? '#516E7F' : '#7A8F68');
                        const customIcon = L.divIcon({
                            className: 'custom-div-icon',
                            html: `<div style="background-color: ${iconColor}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: bold;">${index + 1}</div>`,
                            iconSize: [24, 24],
                            iconAnchor: [12, 12]
                        });
                        const marker = L.marker(item.coordinates, { icon: customIcon }).addTo(map);
                        marker.bindPopup(`
                            <div class="p-2 min-w-[150px]">
                                <h3 class="font-bold text-sm text-[#3E3B38] mb-1">${item.title}</h3>
                                ${item.localTitle ? `<p class="text-xs text-[#516E7F] italic mb-1">${item.localTitle}</p>` : ''}
                                <p class="text-xs text-[#888078]">${item.desc}</p>
                            </div>
                        `);
                        bounds.extend(item.coordinates);
                        latLngs.push(item.coordinates);
                        hasMarkers = true;
                    }
                });

                if (latLngs.length > 1) {
                    L.polyline(latLngs, { color: '#888078', weight: 2, dashArray: '5, 10', opacity: 0.6 }).addTo(map);
                }

                map.invalidateSize();
                if (hasMarkers) {
                    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 18 });
                }
                mapRef.current = map;
            }
        }, 100);

        return () => {
            clearTimeout(timer);
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, [isOpen, city, mapItems]);

    const handleItemClick = (item: ItineraryItem, id: string) => {
        setSelectedItemId(id);
        if (mapRef.current && item.coordinates) {
            mapRef.current.flyTo(item.coordinates, 18, { duration: 1.5 });
             mapRef.current.eachLayer((layer: any) => {
                if (layer.getLatLng && layer.getLatLng().lat === item.coordinates![0]) {
                    layer.openPopup();
                }
            });
        }
    };

    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#3E3B38]/60 backdrop-blur-sm p-4 fade-in" onClick={onClose}>
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] scale-in" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-3 border-b border-[#EBE9E2] bg-white z-20">
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-[#888078] uppercase tracking-wider">{city}</span>
                        <h3 className="text-sm font-bold text-[#3E3B38] truncate max-w-[200px]">{dayTitle}</h3>
                    </div>
                    <button onClick={onClose} className="p-1.5 bg-[#F3F4F6] rounded-full hover:bg-[#E5E7EB] transition-colors">
                        <X className="w-4 h-4 text-[#3E3B38]" />
                    </button>
                </div>
                
                <div className="w-full aspect-square relative bg-[#EBE9E2] shrink-0">
                    <div ref={mapContainerRef} className="absolute inset-0 z-0" />
                    {getGoogleRouteUrl() && (
                        <a 
                            href={getGoogleRouteUrl()!} 
                            target="_blank" 
                            rel="noreferrer"
                            className="absolute bottom-3 right-3 z-[400] bg-white text-[#3E3B38] px-3 py-1.5 rounded-full shadow-lg font-bold text-[10px] flex items-center gap-1.5 border border-[#EBE9E2] hover:bg-gray-50"
                        >
                            <Navigation className="w-3 h-3 text-[#4285F4]" />
                            Google Maps
                        </a>
                    )}
                </div>

                <div className="flex-1 bg-white overflow-y-auto custom-scroll">
                    <div className="p-3 space-y-2">
                        {items.map((item, index) => {
                            if (!item.coordinates) return null;
                             const iconColor = item.type === 'food' ? 'bg-[#D66A54]' : (item.type === 'trans' ? 'bg-[#516E7F]' : 'bg-[#7A8F68]');
                             const isSelected = selectedItemId === (item.id || `temp-${index}`);

                            return (
                                <div 
                                    key={index}
                                    onClick={() => handleItemClick(item, item.id || `temp-${index}`)}
                                    className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${isSelected ? 'bg-[#F9F8F4] border-[#888078]' : 'bg-white border-[#EBE9E2]'}`}
                                >
                                    <div className={`w-5 h-5 shrink-0 rounded-full ${iconColor} text-white flex items-center justify-center text-[10px] font-bold mt-0.5`}>
                                        {mapItems.indexOf(item) + 1}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-[#3E3B38] text-xs truncate">{item.title}</h4>
                                            <span className="text-[10px] text-[#888078] bg-[#F3F4F6] px-1.5 py-0.5 rounded">{item.time}</span>
                                        </div>
                                        {item.localTitle && <p className="text-[10px] text-[#516E7F] italic">{item.localTitle}</p>}
                                    </div>
                                </div>
                            );
                        })}
                        {mapItems.length === 0 && (
                            <div className="text-center text-[#888078] py-8 text-xs">此日行程尚無地圖資訊</div>
                        )}
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};
